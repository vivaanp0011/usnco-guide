import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import React, { act, createElement as h } from "react";
import { diagnosticQuestions } from "../content/problems/diagnostic.ts";
import { equilibriumQuizQuestions } from "../content/problems/equilibrium-quiz.ts";
import { writtenSets } from "../content/written.ts";
import { responseLimit } from "../content/written-index.ts";
import { getPracticeTopic, practiceProblems } from "../src/lib/practice-bank.ts";
import { defaultProgress, importProgressJson } from "../src/lib/progress.ts";
import { quizId } from "../src/lib/recommendations.ts";

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: "http://localhost/",
  pretendToBeVisual: true,
});
const { window } = dom;
for (const key of [
  "window",
  "document",
  "localStorage",
  "HTMLElement",
  "HTMLDetailsElement",
  "HTMLInputElement",
  "HTMLSelectElement",
  "MouseEvent",
  "Element",
  "Node",
  "Event",
  "MutationObserver",
]) {
  Object.defineProperty(globalThis, key, { value: window[key], configurable: true });
}
window.HTMLElement.prototype.scrollIntoView = function () {};
Object.assign(globalThis, {
  React,
  self: window,
  IS_REACT_ACT_ENVIRONMENT: true,
  requestAnimationFrame: window.requestAnimationFrame.bind(window),
  cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
});
const { createRoot } = await import("react-dom/client");
const { ProgressProvider } = await import("../src/components/ProgressProvider.tsx");
const { WrittenWorksheet } =
  await import("../src/app/practice/written/[slug]/WrittenWorksheet.tsx");
const { WrittenList } = await import("../src/app/practice/written/WrittenList.tsx");
const { PracticeBank } = await import("../src/app/practice/PracticeBank.tsx");
const { AppRouterContext } =
  await import("next/dist/shared/lib/app-router-context.shared-runtime.js");
const { HeatingCurve } = await import("../src/components/mdx/HeatingCurve.tsx");
const { ChairModel } = await import("../src/components/mdx/ChairModel.tsx");
const { PathwayModel } = await import("../src/components/mdx/PathwayModel.tsx");
const { ElementTable } = await import("../src/app/reference/ElementTable.tsx");
const { FormulaLab } = await import("../src/app/reference/FormulaLab.tsx");
const { FischerModel } = await import("../src/components/mdx/FischerModel.tsx");
const { ProblemRunner } = await import("../src/components/ProblemRunner.tsx");
const { Assessment } = await import("../src/components/Assessment.tsx");
const { PaperSession } = await import("../src/app/practice/exam/PaperSession.tsx");
const { ReviewClient } = await import("../src/app/practice/review/ReviewClient.tsx");
const { ProgressClient } = await import("../src/app/progress/ProgressClient.tsx");
const { LessonActions } = await import("../src/app/lessons/[slug]/LessonActions.tsx");
const { LessonDirectory } = await import("../src/app/lessons/LessonDirectory.tsx");
const { WeakAcidTitrationCurve } = await import("../src/components/mdx/WeakAcidTitrationCurve.tsx");
const { CellModel } = await import("../src/components/mdx/CellModel.tsx");
const { Predict, UnderstandingCheck, NumericCheck } =
  await import("../src/components/mdx/UnderstandingCheck.tsx");
const rootEl = document.getElementById("root");
const storageKey = "usnco-guide-progress-v1";
const state = () => JSON.parse(localStorage.getItem(storageKey));
const get = (selector) => rootEl.querySelector(selector);
const all = (selector) => Array.from(rootEl.querySelectorAll(selector));
const button = (name) => all("button").find((b) => b.textContent.trim() === name);
let root;
async function mount(component, props) {
  if (root) await act(() => root.unmount());
  root = createRoot(rootEl);
  await act(() => root.render(h(ProgressProvider, {}, h(component, props))));
}
async function click(target) {
  const el = typeof target === "string" ? button(target) : target;
  assert.ok(el, "Missing control " + target + " in " + rootEl.textContent.slice(0, 250));
  assert.ok(!el.disabled, "Disabled " + target);
  await act(async () => {
    el.click();
    await new Promise((resolve) => setTimeout(resolve, 5));
  });
}
async function input(value, selector = "input[type=text]") {
  const el = get(selector);
  assert.ok(el, selector);
  const proto = Object.getPrototypeOf(el);
  await act(() => {
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
    el.dispatchEvent(
      new window.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }),
    );
  });
}
function problem(id) {
  return practiceProblems.find((p) => p.id === id);
}
async function answerQuestion(p) {
  if (p.type === "numeric") await input(String(p.answer));
  else await click(get('input[type=radio][value="' + p.answer + '"]'));
}

const old = { ...defaultProgress, completedLessons: ["mole-map"], bookmarks: ["eq-01"] };
localStorage.setItem(storageKey, JSON.stringify(old));
await mount(LessonActions, { slug: "rate-laws", record: true });
assert.equal(state().lastLessonSlug, "rate-laws");
assert.deepEqual(state().completedLessons, ["mole-map"]);
await click("Mark as complete");
assert.deepEqual(state().completedLessons, ["mole-map", "rate-laws"]);
await mount(LessonDirectory);
await input("models", "select[aria-label='Lesson filter']");
assert.ok(all(".lesson-list li").length >= 9);
await input("concentration cell", "input[type=search]");
assert.equal(all(".lesson-list li").length, 1);
assert.ok(get('a[href="/lessons/nernst#model"]'));

await mount(UnderstandingCheck, {
  id: "uc",
  question: "Test?",
  choices: "one|two",
  answer: "B",
  hint: "Try a hint",
  explanation: "A reason",
});
await click(get("input"));
await click("Check answer");
assert.match(get("[role=status]").textContent, /Try a hint/);
await click("Show solution");
assert.match(get("[role=status]").textContent, /A reason/);
await click(all("input")[1]);
assert.equal(get("[role=status]").textContent, "");
await click("Check answer");
assert.match(get("[role=status]").textContent, /Correct/);
await mount(Predict, {
  question: "Test?",
  choices: "one|two",
  answer: "B",
  explanation: "A reason",
});
assert.ok(button("Lock in my guess").disabled);
await click(get("input"));
assert.equal(get("[role=status]").textContent, "");
await click("Lock in my guess");
assert.match(get("[role=status]").textContent, /The answer is B\. A reason/);
assert.ok(get("fieldset").disabled);
await mount(NumericCheck, {
  id: "nc",
  question: "Test?",
  answer: "4e-6",
  unit: "M",
  tolerance: "1e-8",
  explanation: "A reason",
});
await input("4 × 10⁻⁶ M");
await click("Check answer");
assert.match(get("[role=status]").textContent, /Correct/);
await mount(WeakAcidTitrationCurve);
await click("25 mL");
assert.match(get(".model-readings").textContent, /8\.72/);
await click("25.1 mL");
assert.match(get(".model-readings").textContent, /10\.30/);
await mount(CellModel);
assert.match(get(".model-readings").textContent, /59\.2 mV.*right/);
await input("-5", "input[aria-label='Right [Cu²⁺]']");
assert.match(get(".model-readings").textContent, /-59\.2 mV.*left/);

await mount(ProblemRunner, { problem: problem("mm-01") });
await input("??");
await click("Check answer");
assert.equal(state().problemAttempts["mm-01"], undefined);
await input("1 mol");
await click("Check answer");
assert.equal(state().problemAttempts["mm-01"].attempts, 1);
assert.ok(button("Check answer").disabled);
await click("Hint");
await input("2 mol");
await click("Check answer");
assert.ok(state().problemAttempts["mm-01"].solutionViewed);
assert.ok(get(".problem-solution"));
await click("Save");
assert.ok(state().bookmarks.includes("mm-01"));
await mount(ProblemRunner, { problem: problem("mm-01") });
await input("2");
await click("Check answer");
await click("Hide solution");
await click("Show solution");
assert.equal(state().problemAttempts["mm-01"].solutionViewed, false);
await mount(ProblemRunner, { problem: problem("eq-01") });
await click("Show solution");
assert.equal(state().problemAttempts["eq-01"].attempts, 0);
await answerQuestion(problem("eq-01"));
await click("Check answer");
assert.equal(state().problemAttempts["eq-01"].solutionViewed, true);
console.log("Lesson, model, self-check, practice and progress controls passed.");

await mount(ElementTable);
assert.equal(all(".element-grid button").length, 118);
await input("iron", "input[type=search]");
assert.match(get(".element-preview").textContent, /26 · Iron.*55.85/);
await click(get('.element-grid button[value="26"]'));
assert.equal(get("input[type=search]").value, "");
assert.equal(get('.element-grid [aria-pressed="true"]').value, "26");
await click(get('.periods button[aria-pressed="false"]'));
assert.equal(get('.element-grid [aria-pressed="true"]').value, "1");
await input("999", "input[type=search]");
assert.match(get(".element-preview").textContent, /No match/);
await mount(FormulaLab);
await click("Show breakdown");
assert.match(get(".formula-total").textContent, /399.91 g\/mol/);
assert.match(get("tbody").textContent, /4 × 3 = 12/);
await input("22CO");
assert.equal(get(".formula-total"), null);
await click("Show breakdown");
assert.match(get("[role=alert]").textContent, /coefficient/);
await click("CuSO₄·5H₂O");
await click("Show breakdown");
assert.match(get("tbody").textContent, /4 \+ 1 × 5 = 9/);
assert.match(get(".formula-total").textContent, /249.7 g\/mol/);
console.log("Element search and student formula breakdown passed.");

await mount(ChairModel);
await click("cis");
await click("1,3");
assert.match(get("figcaption").textContent, /Both groups are axial/);
await click("Flip chair");
assert.match(get("figcaption").textContent, /Both methyl groups are equatorial/);
await click("trans");
assert.match(get("figcaption").textContent, /One group is axial/);
await mount(HeatingCurve);
assert.match(get(".model-readings").textContent, /300.0 K.*50% liquid/);
await click("11 kJ");
assert.match(get(".model-readings").textContent, /350.0 K.*100% liquid/);
await mount(PathwayModel);
assert.match(get("figcaption").textContent, /40.0 μM.*10.0%/);
await input("1", "input[type=range]");
assert.match(get("figcaption").textContent, /200.0 μM.*50.0%/);
await mount(FischerModel);
assert.match(get("figcaption").textContent, /represents S/);
await click("Rotate 180°");
assert.match(get("figcaption").textContent, /represents S/);
await click("Rotate 90°");
assert.match(get("figcaption").textContent, /represents R/);
await click("Swap left and right");
assert.match(get("figcaption").textContent, /represents S/);

// Use the actual filter controls and the same Next router context as client pages.
const bank = (props) =>
  h(AppRouterContext.Provider, { value: { push() {} } }, h(PracticeBank, props));
window.history.replaceState(null, "", "/practice/equilibrium?ids=eq-08,eq-09&status=new#eq-08");
await mount(bank, { topic: getPracticeTopic("equilibrium") });
await act(async () => new Promise((resolve) => setTimeout(resolve, 15)));
assert.equal(all("details.problem-details").length, 2);
assert.ok(get("#eq-08[open] .problem-runner"));
await input("1.50", "#eq-08 input[type=text]");
await click("Check answer");
assert.ok(get("#eq-08 .problem-solution"), "Checking a new item must leave the feedback visible");
await click(get("#eq-08 summary"));
assert.equal(get("#eq-08"), null);
await click("Clear filters");
assert.ok(get("#eq-08"));
assert.equal(window.location.search, "");
await input("5", ".bank-selects select");
assert.equal(window.location.search, "?difficulty=5");
assert.equal(all(".problem-details").length, 1);
assert.ok(get("#mix-07"));
window.history.replaceState(null, "", "/practice?difficulty=5");
await mount(bank);
assert.equal(all(".problem-details").length, 15);
window.history.replaceState(null, "", "/");
console.log("Fischer rotations, filter persistence, deep links and advanced set passed.");

const worksheet = { slug: "two-endpoints", parts: writtenSets["two-endpoints"].parts };
await mount(WrittenWorksheet, worksheet);
const textAnswer = "0.1 × .02000 = .002000 mol <em>H₂A</em> 144 g/mol";
await input(textAnswer, "#part-A textarea");
await mount(WrittenWorksheet, worksheet);
assert.equal(get("#part-A textarea").value, textAnswer);
await click("Compare & score");
assert.equal(get(".response-text em"), null, "Saved student writing must be plain text");
await click(get("#part-A input[type=checkbox]"));
await click("Record 1 / 2");
assert.equal(state().written["two-endpoints"][0].credit[0], true);
for (let i = 1; i < 4; i++) {
  await click("Compare & score");
  await click("Record 0 / 2");
}
assert.match(get("h2[aria-live=polite]").textContent, /Self-score · 1 \/ 8/);
assert.ok(get('a[href="/lessons/mole-map"]'));
await mount(WrittenList);
assert.match(rootEl.textContent, /1 \/ 8 points/);
const restored = importProgressJson(JSON.stringify(state()));
assert.deepEqual(restored.written, state().written);
restored.written["two-endpoints"][0] = { response: "x".repeat(5000), credit: ["false", true] };
restored.written["unknown-set"] = [];
const validated = importProgressJson(JSON.stringify(restored));
assert.equal(validated.written["two-endpoints"][0].response.length, responseLimit);
assert.equal(validated.written["two-endpoints"][0].credit, undefined);
assert.equal(validated.written["unknown-set"], undefined);
await mount(WrittenWorksheet, worksheet);
await click("Revise & rescore");
assert.equal(get("#part-A textarea").value, textAnswer);
assert.match(get("h2[aria-live=polite]").textContent, /3 of 4 parts scored/);
console.log("Written drafts, partial credit, revision, export and import validation passed.");

const diag = { questions: diagnosticQuestions, diagnostic: true };
await mount(Assessment, diag);
await answerQuestion(diagnosticQuestions[0]);
await click("Next");
await input("1e-");
await click("Next");
assert.ok(get("[role=alert]"));
await input("0.02 M");
await mount(Assessment, diag);
assert.match(rootEl.textContent, /restored/);
assert.equal(get("input[type=text]").value, "0.02 M");
await click("Next");
await click("Skip");
for (let i = 3; i < diagnosticQuestions.length; i++) {
  await answerQuestion(diagnosticQuestions[i]);
  await click(i + 1 === diagnosticQuestions.length ? "Finish" : "Next");
}
assert.match(rootEl.textContent, /12 of 13 correct/);
assert.equal(state().diagnosticDraft, undefined);
assert.equal(state().diagnosticResults.byTopic.atomic.skipped, 1);
assert.ok(get('a[href="/lessons/periodic-trends"]'));
await click("Save topic");
assert.ok(state().revisitTopics.includes("atomic"));
await click("Retake");
await click("Review last result");
assert.match(rootEl.textContent, /12 of 13 correct/);

await mount(Assessment, { questions: equilibriumQuizQuestions });
await click("Skip");
await click("Back");
for (let i = 0; i < equilibriumQuizQuestions.length; i++) {
  await answerQuestion(equilibriumQuizQuestions[i]);
  await click(i === equilibriumQuizQuestions.length - 1 ? "Finish" : "Next");
}
assert.equal(state().quizResults[quizId].score, equilibriumQuizQuestions.length);
assert.equal(state().quizDrafts, undefined);
await mount(ReviewClient);
await click("Show solution");
await click("Next question");
for (let i = 1; i < 5; i++) await click("Skip question");
assert.match(rootEl.textContent, /0 of 5 correct/);
assert.equal(state().lastReview[0].outcome, "assisted");
await click("New set");
assert.ok(button("Skip question"));
assert.deepEqual(importProgressJson(JSON.stringify(state())).lastReview, state().lastReview);

await mount(PaperSession);
await click("Start paper");
assert.equal(all(".paper-row").length, 60);
assert.match(get("[role=timer]").textContent, /110:00|109:59/);
await click(get('[aria-label="Question 1, D"]'));
await click(get('[aria-label="Question 2, C"]'));
await click(get('[aria-label="Flag question 2"]'));
await mount(PaperSession);
assert.equal(get('[aria-label="Flag question 2"]').getAttribute("aria-pressed"), "true");
assert.equal(get('[aria-label="Question 1, D"]').getAttribute("aria-pressed"), "true");
await click("Finish paper");
await click("Keep working");
await click("Finish paper");
await click("Grade paper");
assert.match(rootEl.textContent, /1 \/ 60 correct/);
assert.match(rootEl.textContent, /1 incorrect · 58 blank · 1 flagged/);
assert.equal(all('.score-list a[href*="#paper-local-"]').length, 60);
assert.ok(get('a[href="/lessons/stereochemistry#paper-local-57"]'));
await click("Retake paper");
await click("Cancel");
assert.equal(all(".paper-row").length, 0);
await click("2026 National I");
await click("Start paper");
const expired = state();
expired.examSheets.national.startedAt = Date.now() - 91 * 60000;
localStorage.setItem(storageKey, JSON.stringify(expired));
await mount(PaperSession);
assert.match(rootEl.textContent, /Time’s up/);
assert.equal(all(".paper-row").length, 0);
assert.ok(state().examSheets.national.finishedAt);
await click("2025 Local");
await click(all("input[name=timing]")[1]);
await click("Start paper");
assert.equal(get("[role=timer]"), null);
assert.equal(state().examSheets.previous.timed, false);
assert.equal(Object.keys(state().examSheets).length, 3);
await click("Finish paper");
await click("Grade paper");
assert.match(get(".paper-note").textContent, /average speed/);
assert.match(rootEl.textContent, /momentum p = hf/);
console.log("Paper grading, flags, timed expiration and separate saved attempts passed.");

await mount(ProgressClient);
assert.match(rootEl.textContent, /Mixed review · 0 \/ 5/);
await click("Reset progress");
await click("Cancel");
assert.ok(state().diagnosticResults);
await input('{"version":1}', "textarea");
await click("Check backup");
assert.match(get("[role=status]").textContent, /unchanged/);
await input(JSON.stringify(old), "textarea");
await click("Check backup");
assert.ok(state().diagnosticResults);
await click("Restore backup");
assert.deepEqual(state().bookmarks, old.bookmarks);
await click("Reset progress");
await click("Clear all progress");
assert.deepEqual(state().bookmarks, []);
await act(() => root.unmount());
window.close();
console.log("Draft, score, skip, resume, review, import and reset checks passed.");
