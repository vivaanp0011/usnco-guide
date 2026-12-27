import assert from "node:assert/strict";
import { readFilters, buildFilterQuery, matchesProblem } from "../src/lib/practice-filters.ts";
import { searchContent } from "../src/lib/search.ts";
import { nextStreak, reviewSet } from "../src/lib/review.ts";
import { practiceProblems } from "../src/lib/practice-bank.ts";
import { defaultProgress } from "../src/lib/progress.ts";

const defaults = readFilters("");
assert.deepEqual(readFilters("?exam=fake&difficulty=9&type=w&status=other"), defaults);
const filters = readFilters(
  "?ids=eq-01,eq-01,eq-03&difficulty=3&type=mc&exam=local&status=bookmarked&q=flask",
);
assert.equal(filters.difficulty, 3);
assert.deepEqual(filters.ids, ["eq-01", "eq-03"]);
assert.deepEqual(readFilters(buildFilterQuery(filters)), filters);
const select = (query, progress = defaultProgress) =>
  practiceProblems.filter((p) => matchesProblem(p, readFilters(query), progress));
assert.ok(select("ids=eq-03").length === 1);
assert.ok(select("q=eq-03").some((p) => p.id === "eq-03"));
assert.deepEqual(
  select("difficulty=3"),
  practiceProblems.filter((p) => p.difficulty === 3),
);
for (const exam of ["local", "national"]) {
  const rows = select("exam=" + exam);
  assert.ok(rows.some((p) => p.examFocus === "both"));
  assert.ok(rows.every((p) => p.examFocus === "both" || p.examFocus === exam));
}
assert.equal(searchContent("eq-09")[0].href, "/practice/equilibrium#eq-09");
assert.equal(searchContent("LE CHATELIER")[0].href, "/lessons/le-chatelier");
assert.equal(searchContent("SN2")[0].href, "/lessons/org-mechanisms");
assert.ok(searchContent("H2O").some((row) => row.type === "problem"));
assert.equal(searchContent("written practice")[0].href, "/practice/written");
assert.equal(searchContent("Fading dye")[0].href, "/practice/written/fading-dye");
assert.equal(searchContent("Limiting reactant")[0].href, "/lessons/mole-map");
assert.deepEqual(
  select("q=NH3").map((p) => p.id),
  select("q=NH₃").map((p) => p.id),
);
assert.ok(select("q=NH3").length > 1);
const now = Date.UTC(2026, 11, 12);
const attempt = (lastCorrect, daysAgo, solutionViewed = false) => ({
  lastCorrect,
  attempts: 1,
  lastAt: new Date(now - daysAgo * 86400000).toISOString(),
  solutionViewed,
});
const progress = {
  ...defaultProgress,
  bookmarks: ["eq-01"],
  problemAttempts: {
    "eq-01": attempt(false, 1),
    "eq-03": attempt(false, 2),
    "mm-01": attempt(true, 1, true),
    "lse-04": attempt(true, 8),
    "ig-01": attempt(true, 1),
  },
};
assert.equal(select("status=bookmarked", progress)[0].id, "eq-01");
assert.equal(select("status=correct", progress).length, 3);
assert.equal(select("status=retry", progress).length, 3);
assert.equal(select("status=new", progress).length, practiceProblems.length - 5);
const next = reviewSet(practiceProblems, progress, [], now, () => 0);
assert.equal(next.length, 5);
assert.equal(new Set(next.map((p) => p.topic)).size, 5);
assert.deepEqual(
  next.slice(0, 3).map((p) => p.id),
  ["eq-03", "mm-01", "lse-04"],
);
assert.ok(!next.some((p) => p.id === "ig-01"));
const previous = next.map((p) => p.id);
assert.ok(
  reviewSet(practiceProblems, progress, previous, now).every((p) => !previous.includes(p.id)),
);
// Gaps grow with successes on separate days, and a miss or a hint starts over.
const at = (daysAgo) => new Date(now - daysAgo * 86400000);
assert.equal(nextStreak(undefined, true, false, at(0)), 1);
assert.equal(nextStreak({ ...attempt(true, 1), streak: 1 }, true, false, at(0)), 2);
assert.equal(nextStreak({ ...attempt(true, 0), streak: 2 }, true, false, at(0)), 2);
assert.equal(nextStreak({ ...attempt(true, 40), streak: 5 }, true, false, at(0)), 5);
assert.equal(nextStreak({ ...attempt(true, 7), streak: 3 }, false, false, at(0)), 0);
assert.equal(nextStreak({ ...attempt(true, 7), streak: 3 }, true, true, at(0)), 0);
assert.equal(nextStreak(attempt(true, 8), true, false, at(0)), 4);
const due = (streak, daysAgo) =>
  reviewSet(
    practiceProblems,
    {
      ...defaultProgress,
      problemAttempts: { "ig-01": { ...attempt(true, daysAgo), streak } },
    },
    [],
    now,
    () => 0,
  )[0].id === "ig-01";
for (const [streak, gap] of [
  [1, 1],
  [2, 3],
  [3, 7],
  [4, 16],
  [5, 35],
]) {
  assert.ok(due(streak, gap));
  assert.ok(!due(streak, gap - 0.5));
}
console.log("practice-filters-check: ok");
