import fs from "node:fs";
import path from "node:path";
import { createProcessor } from "@mdx-js/mdx";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import matter from "gray-matter";
import katex from "katex";
import { lessons, units, subjectAreas } from "../content/curriculum.ts";
import { examPractice, papers, lessonForQuestion } from "../content/exam-practice.ts";
import { writtenSets } from "../content/written.ts";
import { writtenIndex, writtenPartCount } from "../content/written-index.ts";
import { lessonKeywords } from "../content/lesson-keywords.ts";
import { modelNames, objectives } from "../content/learning.ts";
import { lessonPracticeIds, practiceLinkForLesson } from "../content/lesson-practice.ts";
import {
  allProblems,
  diagnosticQuestions,
  equilibriumQuizQuestions,
} from "../content/problems/index.ts";
import { CURATED_PROBLEM_TITLES } from "../content/problem-titles.ts";
import { practiceProblems } from "../src/lib/practice-bank.ts";
import { practiceTopicIds, problemTopicById } from "../src/lib/problem-topic-index.ts";
import { studySequence } from "../src/lib/study-paths.ts";
import { scoreQuestions } from "../src/lib/recommendations.ts";
import { gradeProblem } from "../src/lib/grading.ts";

const root = path.join(import.meta.dirname, "..");
const processor = createProcessor({ remarkPlugins: [remarkMath, remarkGfm] });
const unique = (list) => new Set(list).size === list.length;
const published = lessons.filter((l) => l.status === "published").map((l) => l.slug);
const ids = new Set();
const assigned = new Set();
let errors = 0,
  checks = 0,
  worked = 0,
  references = 0;
function check(ok, issue) {
  if (!ok) {
    console.error(issue);
    errors++;
  }
}
function validateMath(tex, key) {
  try {
    katex.renderToString(tex, { throwOnError: true, strict: "ignore", trust: false });
  } catch (error) {
    check(false, key + " " + error.message.slice(0, 170));
  }
}
function textMath(value, key) {
  const plain = value.replace(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g, (_, display, inline) => {
    validateMath(display ?? inline, key);
    return "";
  });
  check(!plain.includes("$"), key + " has an unmatched math delimiter");
}
function* walk(node) {
  yield node;
  for (const child of node.children ?? []) yield* walk(child);
}
check(unique(lessons.map((l) => l.slug)), "Duplicate lesson slug");
check(unique(units.map((u) => u.id)), "Duplicate unit id");
check(unique(subjectAreas.map((a) => a.id)), "Duplicate subject id");
check(
  unique(studySequence.map((l) => l.slug)) && studySequence.length === published.length,
  "A published lesson is missing from the path sequence or occurs twice",
);
for (const unit of units) {
  for (const slug of unit.lessonSlugs) {
    const lesson = lessons.find((l) => l.slug === slug);
    check(
      lesson?.unitId === unit.id &&
        lesson?.path === unit.path &&
        lesson?.subjectAreaId === unit.subjectAreaId,
      unit.id + " includes a mismatched lesson " + slug,
    );
  }
}
for (const key of Object.keys({
  ...objectives,
  ...lessonKeywords,
  ...modelNames,
  ...lessonPracticeIds,
  ...examPractice,
})) {
  check(published.includes(key), "Stale lesson reference " + key);
}
for (const [index, lesson] of studySequence.entries()) {
  const { slug } = lesson;
  const filename = path.join(root, "content/lessons", slug + ".mdx");
  check(fs.existsSync(filename), "Missing lesson " + slug);
  if (!fs.existsSync(filename)) continue;
  for (const prereq of lesson.prerequisiteSlugs)
    check(
      studySequence.slice(0, index).some((l) => l.slug === prereq),
      slug + " needs earlier lesson " + prereq,
    );
  check(objectives[slug], slug + " has no learning objective");
  const { data, content } = matter(fs.readFileSync(filename, "utf8"));
  check(data.title === lesson.title, slug + " title differs from curriculum");
  const tree = processor.parse(content);
  let examples = 0,
    questions = 0,
    models = 0,
    written = 0,
    predictions = 0,
    recalls = 0,
    headings = 0;
  for (const node of walk(tree)) {
    if (node.type === "math" || node.type === "inlineMath") validateMath(node.value, slug);
    if (node.type === "heading" && node.depth === 2) headings++;
    if (node.type === "link" && node.url.startsWith("/lessons/"))
      check(
        published.includes(node.url.slice(9).split("#")[0]),
        "Unpublished link " + node.url + " in " + slug,
      );
    if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") continue;
    const attr = Object.fromEntries(node.attributes.map((a) => [a.name, a.value]));
    if (node.name === "Worked") {
      examples++;
      check(attr.title, slug + " missing example title");
    } else if (node.name === "Reveal") {
      written++;
      check(attr.prompt, slug + " missing written prompt");
    } else if (node.name === "Predict") {
      predictions++;
      const choices = attr.choices.split("|").map((c) => c.trim());
      check(
        attr.question &&
          attr.explanation &&
          unique(choices) &&
          choices.every(Boolean) &&
          /^[A-Z]$/.test(attr.answer) &&
          attr.answer.charCodeAt(0) - 65 < choices.length,
        slug + " prediction is incomplete",
      );
      for (const field of Object.values(attr)) textMath(field, slug + " prediction");
    } else if (node.name === "Recall") {
      recalls++;
      const [prompts, replies] = [attr.questions, attr.answers].map((v) => v.split("|"));
      check(
        prompts.length === 3 &&
          replies.length === 3 &&
          [...prompts, ...replies].every((v) => v.trim()),
        slug + " recall needs three questions, each with an answer",
      );
      for (const field of Object.values(attr)) textMath(field, slug + " recall");
    } else if (node.name === "UnderstandingCheck" || node.name === "NumericCheck") {
      questions++;
      const key = slug + "/" + attr.id;
      check(attr.id && !ids.has(attr.id), "Duplicate or absent check id " + key);
      ids.add(attr.id);
      check(
        attr.question && attr.explanation && (attr.hint || attr.feedback),
        key + " needs a prompt, feedback and explanation",
      );
      if (node.name === "UnderstandingCheck") {
        const choices = attr.choices.split("|").map((c) => c.trim());
        check(
          choices.length >= 2 &&
            unique(choices) &&
            choices.every(Boolean) &&
            /^[A-Z]$/.test(attr.answer) &&
            attr.answer.charCodeAt(0) - 65 < choices.length,
          key + " choices or key are invalid",
        );
        if (attr.feedback)
          check(
            attr.feedback.split("|").length === choices.length,
            key + " feedback length differs",
          );
      } else {
        check(
          attr.answer !== "" &&
            Number.isFinite(Number(attr.answer)) &&
            Number.isFinite(Number(attr.tolerance)) &&
            Number(attr.tolerance) >= 0,
          key + " numeric key or tolerance missing",
        );
      }
      for (const field of Object.values(attr)) if (typeof field === "string") textMath(field, key);
    } else if (/(Model|Curve|Map)$/.test(node.name)) models++;
  }
  worked += examples;
  checks += questions;
  check(
    headings >= 2 && examples >= 2 && questions >= 2 && written >= 1,
    slug + " needs sections, worked examples, checks and a written prompt",
  );
  check(predictions === 1 && recalls === 1, slug + " needs one prediction and one recall");
  check(models === (modelNames[slug] ? 1 : 0), slug + " model directory mismatch");
  const set = lessonPracticeIds[slug] ?? [];
  check(set.length >= 2 && unique(set), slug + " practice set missing or duplicated");
  check(
    practiceLinkForLesson(slug).startsWith("/practice/" + lesson.subjectAreaId + "?ids="),
    slug + " practice route mismatch",
  );
  for (const id of set) {
    assigned.add(id);
    check(
      practiceProblems.some((p) => p.id === id && p.topic === lesson.subjectAreaId),
      slug + " missing or mismatched practice ID " + id,
    );
  }
  const links = examPractice[slug] ?? [];
  references += links.length;
  check(links.length, slug + " has no past exam link");
  for (const [id, q, page, hint] of links)
    check(
      papers[id] &&
        page > 0 &&
        page < papers[id].key &&
        parseInt(q, 10) > 0 &&
        parseInt(q, 10) <= (id === "written" ? 8 : 60) &&
        hint,
      slug + " invalid paper reference " + id + "/" + q,
    );
}

for (const id of ["local", "previous", "national"]) {
  for (let number = 1; number <= 60; number++) {
    const slug = lessonForQuestion(id, number);
    check(
      published.includes(slug) &&
        examPractice[slug].some(([paper, q]) => paper === id && q === String(number)),
      "Missing review for " + id + " " + number,
    );
  }
}

check(unique(writtenIndex.map((w) => w.slug)), "Duplicate written set");
for (const { slug, title, minutes } of writtenIndex) {
  const sheet = writtenSets[slug];
  check(
    title && minutes > 0 && sheet.intro && sheet.parts.length === writtenPartCount,
    slug + " incomplete written set",
  );
  if (sheet.headers)
    check(
      sheet.rows.length && sheet.rows.every((row) => row.length === sheet.headers.length),
      slug + " invalid written data table",
    );
  for (const part of sheet.parts) {
    check(
      part.prompt &&
        part.solution &&
        part.criteria.length === 2 &&
        part.criteria.every(Boolean) &&
        unique(part.criteria),
      slug + " invalid scoring guide",
    );
    check(published.includes(part.lesson), slug + " has no review lesson for " + part.lesson);
    textMath(part.solution, slug);
  }
}
const practiceIds = practiceProblems.map((p) => p.id);
check(unique(allProblems.map((p) => p.id)), "Duplicate problem id");
for (const p of allProblems) {
  check(!p.title, p.id + " legacy title should be in the curated index");
  check(
    practiceTopicIds.includes(p.topic) && p.difficulty >= 1 && p.difficulty <= 5,
    p.id + " unknown topic or level",
  );
  check(p.hints?.length && p.solution && p.question, p.id + " incomplete problem");
  if (p.type === "mc") {
    check(
      p.choices?.length === 4 && unique(p.choices) && /^[A-D]$/.test(p.answer),
      p.id + " invalid MC answer/choices",
    );
  } else {
    check(
      p.type === "numeric" &&
        Number.isFinite(p.answer) &&
        Number.isFinite(p.tolerance) &&
        p.tolerance >= 0,
      p.id + " invalid numeric key or tolerance",
    );
  }
  check(
    gradeProblem(p, String(p.answer) + (p.answerUnit ? " " + p.answerUnit : "")).correct,
    p.id + " grader rejects key",
  );
  for (const field of [
    p.question,
    ...(p.choices ?? []),
    p.solution,
    ...p.hints,
    p.commonWrongApproaches,
  ])
    if (field) textMath(field, p.id);
  if (!practiceIds.includes(p.id)) continue;
  check(assigned.has(p.id), p.id + " assigned to no lessons");
  check(CURATED_PROBLEM_TITLES[p.id], p.id + " missing curated title");
  check(problemTopicById[p.id] === p.topic, p.id + " wrong middleware topic");
}
for (const key of Object.keys(problemTopicById))
  check(practiceIds.includes(key), key + " stale middleware ID");
for (const { lesson, problem } of scoreQuestions(
  [...diagnosticQuestions, ...equilibriumQuizQuestions],
  {},
).rows)
  check(lesson, problem.id + " has no lesson recommendation");
const problemDir = path.join(root, "content/problems");
for (const file of fs
  .readdirSync(problemDir)
  .filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const contents = fs.readFileSync(path.join(problemDir, file), "utf8");
  for (const [, id] of contents.matchAll(/\bid:\s*"([^"]+)"/g))
    check(
      allProblems.some((p) => p.id === id),
      "Unregistered problem " + id + " in " + file,
    );
}
for (const dir of ["src", "content"]) {
  for (const file of fs.readdirSync(path.join(root, dir), { recursive: true })) {
    if (!/\.(tsx?|mdx?)$/.test(file) || file === "middleware.ts") continue;
    const source = fs.readFileSync(path.join(root, dir, file), "utf8");
    check(!/\/practice\?(?:topic|ids)=/.test(source), "Legacy practice route in " + file);
  }
}
if (errors) {
  console.error(errors + " content validation errors");
  process.exit(1);
}
console.log(
  "Validated " +
    published.length +
    " lessons, " +
    worked +
    " examples, " +
    checks +
    " checks, " +
    Object.keys(modelNames).length +
    " models, " +
    references +
    " exam links and " +
    practiceProblems.length +
    " practice problems and " +
    writtenIndex.length +
    " written sets.",
);
