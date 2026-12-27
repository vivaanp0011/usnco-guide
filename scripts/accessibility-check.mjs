// Inspect built markup. JSDOM never executes the site's scripts or fetches its resources.
// A real keyboard, screen reader and contrast review still needs a browser.
import assert from "node:assert/strict";
import axe from "axe-core";
import { JSDOM } from "jsdom";

const host = new URL(process.argv[2] || "http://127.0.0.1:3019").origin;
const map = await fetch(host + "/sitemap.xml", {
  redirect: "error",
  signal: AbortSignal.timeout(30000),
});
assert.equal(map.status, 200);
const paths = [...(await map.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);
assert.ok(paths.includes("/") && paths.includes("/lessons") && paths.includes("/practice"));
// Kept out of the sitemap on purpose, but still a page students use.
paths.push("/progress");
const problems = new Map();
for (const path of paths) {
  const response = await fetch(new URL(path, host), {
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200, path);
  const dom = new JSDOM(await response.text(), {
    url: new URL(path, host).href,
    runScripts: "outside-only",
  });
  try {
    const doc = dom.window.document;
    assert.equal(doc.querySelectorAll("main").length, 1, path);
    assert.equal(doc.querySelectorAll("h1").length, 1, path);
    assert.ok(
      doc.querySelector("main h1") && doc.querySelector('a[href="#app-main-content"]'),
      path,
    );
    dom.window.eval(axe.source);
    const { violations, incomplete } = await dom.window.axe.run(dom.window.document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
      },
      // These require layout, canvas or hit testing. Check main and h1 directly above.
      rules: Object.fromEntries(
        [
          "color-contrast",
          "target-size",
          "label-content-name-mismatch",
          "landmark-one-main",
          "page-has-heading-one",
        ].map((key) => [key, { enabled: false }]),
      ),
      resultTypes: ["violations"],
    });
    for (const entry of incomplete)
      if (entry.error) throw new Error(path + " " + entry.id + " " + entry.error.message);
    for (const violation of violations) {
      const { id, help, nodes } = violation;
      if (!problems.has(id)) problems.set(id, { help, examples: [], paths: [] });
      const item = problems.get(id);
      item.paths.push(path);
      for (const node of nodes.slice(0, 2)) {
        if (item.examples.length < 3)
          item.examples.push(path + " " + node.target.join(", ") + " " + node.failureSummary);
      }
    }
  } finally {
    dom.window.close();
  }
}
for (const [id, item] of problems)
  console.error(id, item.help, item.paths.length + " pages", item.examples.join("\n"));
console.log(
  "Audited " +
    paths.length +
    " server-rendered pages. " +
    problems.size +
    " accessibility rules failed.",
);
if (problems.size) process.exitCode = 1;
