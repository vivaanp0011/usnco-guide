// Inspect public HTTP responses and SSR markup without executing client scripts.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { site } from "../content/site.ts";
import { getPublishedLessons } from "../content/curriculum.ts";
import { examPractice, lessonForQuestion, questionAnchor } from "../content/exam-practice.ts";
import { lessonPracticeIds } from "../content/lesson-practice.ts";
import { modelNames } from "../content/learning.ts";
import { writtenIndex } from "../content/written-index.ts";
import { practiceProblems } from "../src/lib/practice-bank.ts";
import { searchContent } from "../src/lib/search.ts";

const host = new URL(process.argv[2] || "http://127.0.0.1:3019").origin;
const origin = new URL(site.productionUrl).origin;
const errors = [];
const ids = new Map();
const titles = new Map();
const targets = new Map();
const assets = new Set([
  "/robots.txt",
  "/favicon.ico",
  "/icon.svg",
  "/og-image.png",
  "/art/hero.webp",
]);
let checks = 0,
  examples = 0,
  formulas = 0,
  models = 0,
  exams = 0;
function expect(ok, why) {
  if (!ok) errors.push(why);
}

async function request(path, options) {
  const url = new URL(path, host);
  assert.equal(url.origin, host);
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
    ...options,
  });
  return response;
}
async function visitAll(entries, fn) {
  const queue = [...entries];
  async function visitNext() {
    while (queue.length) {
      const item = queue.shift();
      try {
        await fn(item);
      } catch (error) {
        errors.push(item + " " + error.message + " " + (error.cause?.message ?? ""));
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, () => visitNext()));
}

const response = await request("/sitemap.xml");
assert.equal(response.status, 200, "Missing sitemap");
const sitemap = await response.text();
const pages = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => {
  const entry = new URL(url);
  assert.equal(entry.origin, origin);
  return entry.pathname;
});
assert.equal(pages.length, new Set(pages).size, "Duplicate sitemap URL");
for (const row of getPublishedLessons())
  expect(pages.includes("/lessons/" + row.slug), "No sitemap entry for " + row.slug);
for (const row of writtenIndex)
  expect(pages.includes("/practice/written/" + row.slug), "No sitemap entry for " + row.slug);
// Personal pages stay out of search results and the sitemap, but still get every page check.
const unlisted = ["/progress"];
for (const path of unlisted) expect(!pages.includes(path), path + " should not be in the sitemap");
function target(link, from) {
  const url = new URL(link, new URL(from, origin));
  if (url.origin !== origin) return;
  const key = url.pathname + url.hash;
  if (!targets.has(key)) targets.set(key, from);
}
await visitAll([...pages, ...unlisted], async (path) => {
  const response = await request(path);
  assert.equal(response.status, 200, path + " returned " + response.status);
  const html = await response.text();
  const dom = new JSDOM(html);
  try {
    const doc = dom.window.document;
    const all = (q) => Array.from(doc.querySelectorAll(q));
    const test = (ok, why) => expect(ok, path + " " + why);
    test(response.headers.get("content-type")?.includes("text/html"), "wrong MIME type");
    test(
      response.headers.get("content-security-policy")?.includes("object-src 'none'"),
      "missing expected CSP",
    );
    test(doc.documentElement.lang === "en", "missing language");
    test(doc.title.includes("USNCO"), "missing title");
    if (unlisted.includes(path))
      test(
        doc.querySelector('meta[name="robots"]')?.content.includes("noindex"),
        "should be noindex",
      );
    test(!titles.has(doc.title), "title duplicates " + titles.get(doc.title));
    titles.set(doc.title, path);
    const canonical = doc.querySelector("link[rel=canonical]")?.href;
    test(canonical === new URL(path, origin).href, "wrong canonical " + canonical);
    test(
      doc.querySelector('meta[name="description"]')?.content?.length > 20,
      "missing description",
    );
    test(
      doc.querySelector('meta[property="og:image"]')?.content === origin + "/og-image.png",
      "incorrect share image",
    );
    test(
      all("main").length === 1 &&
        all("h1").length === 1 &&
        doc.querySelector("main h1")?.textContent.trim(),
      "missing or duplicate heading",
    );
    test(!doc.querySelector("main template[data-dgst],.katex-error"), "SSR or math error");
    test(!doc.querySelector("img:not([alt])"), "image has no text alternative");
    test(!doc.body.textContent.includes("\uFFFD"), "bad character encoding");
    const allIds = all("[id]").map((el) => el.id);
    test(
      allIds.length === new Set(allIds).size,
      "duplicate IDs " + allIds.filter((id, i) => i !== allIds.indexOf(id)).join(", "),
    );
    ids.set(path, new Set(allIds));
    for (const script of all('script[type="application/ld+json"]')) JSON.parse(script.textContent);
    for (const a of all("a[href]")) {
      const link = a.getAttribute("href");
      test(link && link !== "#" && !link.startsWith("javascript:"), "empty or invalid link");
      target(link, path);
      if (a.target === "_blank")
        test(/noreferrer|noopener/.test(a.rel), "missing external link protection");
    }
    for (const el of all('link[rel="stylesheet"],script[src],link[as="font"]')) {
      const ref = el.getAttribute("href") ?? el.getAttribute("src");
      if (ref.startsWith("/_next/static/")) assets.add(ref);
    }
    if (path === "/") {
      const art = doc.querySelector(".hero-art img");
      test(art?.getAttribute("src")?.includes("hero.webp"), "missing main illustration");
      test(all(".path-tile").length === 3, "missing study path");
      const small = art?.getAttribute("srcset")?.split(",")[0].trim().split(" ")[0];
      if (small?.startsWith("/_next/")) assets.add(small);
      test(
        doc.querySelector('a[href="/practice"]') && doc.querySelector('a[href="/diagnostic"]'),
        "missing starter link",
      );
    }
    if (path === "/reference") {
      test(all(".element-grid button").length === 118, "incomplete periodic table");
      test(all(".ref-equation .katex").length === 10, "reference equations missing");
      test(all("#constants tbody tr").length === 9, "constants incomplete");
    }
    if (path.startsWith("/lessons/")) {
      const slug = path.split("/").at(-1);
      const content = doc.querySelector(".lesson-content");
      test(!!content, "empty lesson");
      test(
        all(".self-check").length >= 2 && all(".worked").length >= 2 && all(".reveal").length > 0,
        "missing practice activity",
      );
      test(all(".model").length === (modelNames[slug] ? 1 : 0), "interactive model mismatch");
      test(
        all(".lesson-set .problem-details").length === lessonPracticeIds[slug].length,
        "problem count mismatch",
      );
      test(all(".exam-links li").length === examPractice[slug].length, "paper count mismatch");
      test(!content?.textContent.includes("$"), "unrendered formula");
      const tables = all(".lesson-content .scroll-table");
      const labels = tables.map((el) => el.getAttribute("aria-label"));
      test(
        labels.every((label) => label?.startsWith("Table ")) &&
          labels.length === new Set(labels).size,
        "missing or duplicate table label",
      );
      checks += all(".self-check").length;
      examples += all(".worked").length;
      formulas += all(".katex").length;
      models += all(".model").length;
      exams += all(".exam-links li").length;
    }
    if (path.startsWith("/practice/written/"))
      test(all(".written-part").length === 4, "missing written question");
  } finally {
    dom.window.close();
  }
});
for (const id of ["local", "previous", "national"])
  for (let q = 1; q <= 60; q++) {
    target("/lessons/" + lessonForQuestion(id, q) + "#" + questionAnchor(id, q), "practice paper");
  }
for (const p of practiceProblems) target("/practice/" + p.topic + "#" + p.id, "problem bank");
for (const result of [
  "periodic table",
  "molar mass",
  "equations",
  "constants",
  "equilibrium",
  "titration",
  "buffer",
  "activity",
  "thermo",
  "structure",
  "paper",
  "organic",
  "gas",
].flatMap((q) => searchContent(q, 100)))
  target(result.href, "search");
for (const [key, from] of targets) {
  const url = new URL(key, origin);
  const found = ids.get(url.pathname);
  expect(found, "Missing page " + key + " linked from " + from);
  if (found && url.hash)
    expect(
      found.has(decodeURIComponent(url.hash.slice(1))),
      "Missing target " + key + " linked from " + from,
    );
}
await visitAll(assets, async (asset) => {
  const response = await request(asset, { headers: { accept: "image/webp,*/*" } });
  expect(response.status === 200, asset + " returned " + response.status);
  const bytes = await response.arrayBuffer();
  expect(bytes.byteLength > 0, "Empty asset " + asset);
  if (asset.startsWith("/_next/image"))
    expect(response.headers.get("content-type")?.startsWith("image/"), "Image optimization failed");
});
for (const [path, expected] of [
  ["/practice?topic=redox&difficulty=3", "/practice/redox?difficulty=3"],
  ["/practice?ids=eq-08", "/practice/equilibrium#eq-08"],
  ["/practice?topic=bad", "/practice"],
]) {
  const res = await request(path);
  const dest = new URL(res.headers.get("location") ?? "/missing", host);
  expect(
    [307, 308].includes(res.status) && dest.pathname + dest.search + dest.hash === expected,
    "Bad redirect from " + path + " to " + dest,
  );
  await res.body?.cancel();
}
for (const path of [
  "/lessons/no-such-lesson",
  "/practice/unknown-subject",
  "/practice/written/no-such-set",
]) {
  const res = await request(path);
  expect(res.status === 404, path + " should be 404, got " + res.status);
  await res.body?.cancel();
}
console.log(
  host +
    " · " +
    ids.size +
    " pages, " +
    targets.size +
    " link targets, " +
    assets.size +
    " assets.",
);
console.log(
  examples +
    " examples, " +
    checks +
    " checks, " +
    models +
    " models, " +
    formulas +
    " formulas and " +
    exams +
    " past questions in rendered HTML.",
);
if (errors.length) {
  console.error(errors.length + " errors. First 20 below.");
  for (const issue of errors.slice(0, 20)) console.error(issue);
  process.exitCode = 1;
} else
  console.log(
    "All server-rendered pages, metadata, internal links, legacy redirects, assets and 404s passed.",
  );
