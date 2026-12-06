import assert from "node:assert/strict";

// Mirror of src/lib/grading.ts for CI-less smoke checks
function gradeNumericAnswer(userInput, expected, options = {}) {
  const trimmed = userInput.trim();
  if (!trimmed) return { correct: false };
  const unit = options.answerUnit?.trim();
  const requireUnit = options.requireUnit ?? Boolean(unit);
  let valueStr = trimmed;
  let userUnit;
  const parts = trimmed.split(/\s+/);
  if (parts.length >= 2) {
    valueStr = parts[0];
    userUnit = parts.slice(1).join(" ");
  }
  const value = Number(valueStr);
  if (Number.isNaN(value)) return { correct: false };
  if (requireUnit && unit && (!userUnit || userUnit.toLowerCase() !== unit.toLowerCase())) {
    return { correct: false };
  }
  const tol = options.tolerance ?? Math.max(Math.abs(expected) * 0.01, 1e-6);
  return { correct: Math.abs(value - expected) <= tol };
}

assert.equal(gradeNumericAnswer("64", 64).correct, true);
assert.equal(gradeNumericAnswer("63", 64, { tolerance: 1 }).correct, true);
assert.equal(gradeNumericAnswer("62", 64, { tolerance: 1 }).correct, false);
assert.equal(gradeNumericAnswer("1.6 M", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(gradeNumericAnswer("1.6", 1.6, { answerUnit: "M", requireUnit: true }).correct, false);
assert.equal(gradeNumericAnswer("5.9e-5", 0.000059, { tolerance: 0.00001 }).correct, true);
assert.equal(gradeNumericAnswer("0.181", 0.181, { tolerance: 0.003 }).correct, true);
assert.equal(gradeNumericAnswer("0.20", 0.181, { tolerance: 0.003 }).correct, false);
console.log("grading-check: ok");