/**
 * Remove legacy clipped `title` fields from problem banks.
 * Display titles come from content/problem-titles.ts via problemTitle().
 */
import fs from "node:fs";
import path from "node:path";

const dir = path.join(import.meta.dirname, "..", "content/problems");
let removed = 0;

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".ts") || file === "index.ts") continue;
  const fp = path.join(dir, file);
  const src = fs.readFileSync(fp, "utf8");
  const next = src.replace(/^\s+title:\s*"[^"]*",\n/gm, () => {
    removed++;
    return "";
  });
  if (next !== src) fs.writeFileSync(fp, next);
}

console.log(`strip-problem-titles: removed ${removed} title field(s)`);