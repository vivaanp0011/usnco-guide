import assert from "node:assert/strict";

function parseDifficultyParam(raw) {
  if (!raw || raw === "all") return "all";
  const n = Number(raw);
  if (n >= 1 && n <= 5 && Number.isInteger(n)) return n;
  return "all";
}

assert.equal(parseDifficultyParam(null), "all");
assert.equal(parseDifficultyParam("3"), 3);
assert.equal(typeof parseDifficultyParam("3"), "number");
assert.equal(parseDifficultyParam("3") === 3, true);
assert.equal(parseDifficultyParam("3") === "3", false);
assert.equal(parseDifficultyParam("9"), "all");
console.log("practice-filters-check: ok");