import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = path.join(import.meta.dirname, "..");

/** Dynamic import of TS curriculum via transpile is heavy; parse slugs from file text. */
function readCurriculumLessons() {
  const text = fs.readFileSync(path.join(root, "content/curriculum.ts"), "utf8");
  const slugs = [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  const published = new Set();
  const planned = new Set();
  const blocks = text.split(/slug:\s*"/).slice(1);
  for (const block of blocks) {
    const slug = block.match(/^([^"]+)"/)?.[1];
    if (!slug) continue;
    const status = block.includes('status: "published"') ? "published" : "planned";
    if (status === "published") published.add(slug);
    else planned.add(slug);
  }
  const prereqRe = /prerequisiteSlugs:\s*\[([^\]]*)\]/g;
  const prereqs = new Map();
  for (const m of text.matchAll(/slug:\s*"([^"]+)"[\s\S]*?prerequisiteSlugs:\s*\[([^\]]*)\]/g)) {
    const slug = m[1];
    const list = m[2]
      .split(",")
      .map((s) => s.replace(/["\s]/g, ""))
      .filter(Boolean);
    prereqs.set(slug, list);
  }
  return { published, planned, prereqs, allSlugs: [...new Set(slugs)] };
}

function loadProblems() {
  const indexPath = path.join(root, "content/problems/index.ts");
  if (!fs.existsSync(indexPath)) return [];
  const files = fs
    .readdirSync(path.join(root, "content/problems"))
    .filter((f) => f.endsWith(".ts") && f !== "index.ts");
  const problems = [];
  for (const file of files) {
    const src = fs.readFileSync(path.join(root, "content/problems", file), "utf8");
    for (const m of src.matchAll(/id:\s*"([^"]+)"/g)) {
      problems.push({ id: m[1], file });
    }
    for (const m of src.matchAll(/answer:\s*("([A-J])"|([0-9.+-eE]+))/g)) {
      /* counted per problem below */
    }
  }
  const ids = problems.map((p) => p.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  return { problems, dup, files };
}

const { published, prereqs, allSlugs } = readCurriculumLessons();
const lessonsDir = path.join(root, "content/lessons");
let errors = 0;

for (const slug of published) {
  const mdx = path.join(lessonsDir, `${slug}.mdx`);
  if (!fs.existsSync(mdx)) {
    console.error(`missing MDX for published lesson: ${slug}`);
    errors++;
  }
}

for (const [slug, reqs] of prereqs) {
  for (const r of reqs) {
    if (!allSlugs.includes(r)) {
      console.error(`unknown prereq ${r} on lesson ${slug}`);
      errors++;
    }
    if (published.has(slug) && !published.has(r) && reqs.length) {
      console.warn(`warn: published ${slug} lists prereq ${r} not published`);
    }
  }
}

const { problems, dup } = loadProblems();
if (dup.length) {
  console.error(`duplicate problem ids: ${dup.join(", ")}`);
  errors++;
}

const titlesPath = path.join(root, "content/problem-titles.ts");
const titleSrc = fs.readFileSync(titlesPath, "utf8");
const curatedIds = new Set([...titleSrc.matchAll(/"([^"]+)":/g)].map((m) => m[1]));
const PRACTICE_SKIP = /^(diag-|eq-quiz-)/;
for (const { id } of problems) {
  if (PRACTICE_SKIP.test(id)) continue;
  if (!curatedIds.has(id)) {
    console.error(`missing curated title for practice id: ${id}`);
    errors++;
  }
}
for (const file of fs.readdirSync(path.join(root, "content/problems"))) {
  if (!file.endsWith(".ts") || file === "index.ts") continue;
  const src = fs.readFileSync(path.join(root, "content/problems", file), "utf8");
  if (/^\s+title:\s*"/m.test(src)) {
    console.error(`legacy title field remains in content/problems/${file}`);
    errors++;
  }
}

const lessonPractice = path.join(root, "content/lesson-practice.ts");
if (fs.existsSync(lessonPractice)) {
  const lp = fs.readFileSync(lessonPractice, "utf8");
  for (const m of lp.matchAll(/"([^"]+)":\s*\[([^\]]+)\]/g)) {
    const lesson = m[1];
    if (!published.has(lesson) && lesson.includes("-")) {
      /* ok */
    }
  }
}

const indexSrc = fs.readFileSync(path.join(root, "src/lib/problem-topic-index.ts"), "utf8");
const indexed = new Map([...indexSrc.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]));
const problemsDir = path.join(root, "content/problems");
for (const file of fs.readdirSync(problemsDir)) {
  if (!file.endsWith(".ts") || file === "index.ts") continue;
  const src = fs.readFileSync(path.join(problemsDir, file), "utf8");
  for (const block of src.split(/\n  \{/)) {
    const id = block.match(/id:\s*"([^"]+)"/)?.[1];
    const topic = block.match(/topic:\s*"([^"]+)"/)?.[1];
    if (!id || !topic) continue;
    if (id.startsWith("diag-") || id.startsWith("eq-quiz-")) continue;
    if (indexed.get(id) !== topic) {
      console.error(`problem-topic-index mismatch for ${id}: file has ${topic}, index has ${indexed.get(id)}`);
      errors++;
    }
  }
}

function walk(dir, hits) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      walk(full, hits);
    } else if (/\.(tsx|ts|mdx|md)$/.test(entry.name)) {
      const text = fs.readFileSync(full, "utf8");
      if (text.includes("/practice?")) hits.push(path.relative(root, full));
    }
  }
}
const queryLinks = [];
walk(path.join(root, "content"), queryLinks);
walk(path.join(root, "src"), queryLinks);
for (const file of queryLinks) {
  if (file === "src/middleware.ts") continue;
  console.error(`old practice query link remains in ${file}`);
  errors++;
}

if (errors) {
  console.error(`validate-content: ${errors} error(s)`);
  process.exit(1);
}
console.log(
  `validate-content: ok (${published.size} published lessons, ${allSlugs.length} total slugs)`,
);