import assert from "node:assert/strict";

const NUMERIC_AND_UNIT_RE =
  /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:\s*(.*))?$/i;

function normalizeUnit(raw) {
  const cleaned = raw
    .trim()
    .replace(/⁻¹/g, "^-1")
    .replace(/⁻²/g, "^-2")
    .replace(/⁻³/g, "^-3")
    .replace(/¹/g, "^1")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/[·*×]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned === "M") return "mol/L";
  const compact = cleaned
    .toLowerCase()
    .replace(/\bliter(s)?\b/g, "l")
    .replace(/\blitre(s)?\b/g, "l")
    .replace(/\bmilliliter(s)?\b/g, "ml")
    .replace(/\bmillilitre(s)?\b/g, "ml")
    .replace(/\bmolar\b/g, "mol/l")
    .replace(/\bmoles\b/g, "mol")
    .replace(/\bmole\b/g, "mol")
    .replace(/\bgrams?\b/g, "g")
    .replace(/\batmospheres?\b/g, "atm")
    .replace(/\bseconds?\b/g, "s")
    .replace(/\bsec\b/g, "s")
    .replace(/\bminutes?\b/g, "min")
    .replace(/\bvolts?\b/g, "v")
    .replace(/\s+/g, "");
  if (
    compact === "mol/l" ||
    compact === "moll^-1" ||
    compact === "mol/dm^3" ||
    compact === "mol/dm3" ||
    compact === "moldm^-3"
  ) {
    return "mol/L";
  }
  if (compact === "kj/mol" || compact === "kjmol^-1") return "kJ/mol";
  if (compact === "j/mol" || compact === "jmol^-1") return "J/mol";
  if (compact === "g/mol" || compact === "gmol^-1") return "g/mol";
  if (compact === "1/s" || compact === "s^-1") return "s^-1";
  if (compact === "ml") return "mL";
  if (compact === "kj") return "kJ";
  if (/^[a-zA-Z]$/.test(cleaned)) {
    if (cleaned === "l") return "L";
    if (cleaned === "v") return "V";
    return cleaned;
  }
  return compact;
}

function gradeNumericAnswer(userInput, expected, options = {}) {
  const trimmed = userInput.trim().slice(0, 200).replace(/−/g, "-");
  if (!trimmed) return { correct: false, invalidFormat: true, feedback: "Enter a numerical value." };
  if (trimmed.includes(",")) {
    return { correct: false, invalidFormat: true, feedback: "No commas" };
  }
  const unit = options.answerUnit?.trim();
  const requireUnit = options.requireUnit ?? Boolean(unit);
  const match = NUMERIC_AND_UNIT_RE.exec(trimmed);
  if (!match) return { correct: false, invalidFormat: true, feedback: "Bad number" };
  const valueStr = match[1];
  const trailing = (match[2] ?? "").trim();
  if (/^e[+-]?(?:\d|$)/i.test(trailing)) {
    return { correct: false, invalidFormat: true, feedback: "Bad exponent" };
  }
  const value = Number(valueStr);
  if (!Number.isFinite(value)) return { correct: false, invalidFormat: true, feedback: "Nonfinite" };
  const userUnit = trailing || undefined;
  if (userUnit && !unit) return { correct: false, invalidFormat: true, feedback: "Unexpected unit" };
  if (userUnit && unit && normalizeUnit(userUnit) !== normalizeUnit(unit)) {
    return { correct: false, invalidFormat: true, feedback: "Unit mismatch" };
  }
  if (requireUnit && unit && !userUnit) return { correct: false, invalidFormat: true, feedback: "Missing unit" };
  const tol = options.tolerance ?? Math.max(Math.abs(expected) * 0.01, 1e-6);
  const correct = Math.abs(value - expected) <= tol;
  return {
    correct,
    invalidFormat: false,
    feedback: correct
      ? "Correct."
      : "Not quite. Check your setup, sign, or rounding, or open a hint or the worked solution.",
  };
}

assert.equal(gradeNumericAnswer("64", 64).correct, true);
assert.equal(gradeNumericAnswer("64 bananas", 64).correct, false);
assert.equal(gradeNumericAnswer("64 bananas", 64).invalidFormat, true);
assert.equal(gradeNumericAnswer("1,370", 1370).invalidFormat, true);
assert.equal(gradeNumericAnswer("1.2e", 1.2).invalidFormat, true);
assert.equal(gradeNumericAnswer("63", 64, { tolerance: 1 }).correct, true);
const wrong = gradeNumericAnswer("62", 64, { tolerance: 1 });
assert.equal(wrong.correct, false);
assert.equal(wrong.invalidFormat, false);
assert.equal(wrong.feedback.includes("64"), false);
assert.equal(gradeNumericAnswer("Infinity", 64).correct, false);
assert.equal(gradeNumericAnswer("NaN", 64).correct, false);
assert.equal(gradeNumericAnswer("1.6 M", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(gradeNumericAnswer("1.6M", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(gradeNumericAnswer("0.02M", 0.02, { answerUnit: "M", requireUnit: false }).correct, true);
assert.equal(gradeNumericAnswer("0.30atm", 0.3, { answerUnit: "atm", requireUnit: false }).correct, true);
assert.equal(gradeNumericAnswer("1.6 mol/L", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(gradeNumericAnswer("1.6 mol L^-1", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(gradeNumericAnswer("1.6 mol·L⁻¹", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(gradeNumericAnswer("1.6 m", 1.6, { answerUnit: "M", requireUnit: true }).correct, false);
assert.equal(gradeNumericAnswer("1.6", 1.6, { answerUnit: "M", requireUnit: true }).correct, false);
assert.equal(gradeNumericAnswer("5.9e-5", 0.000059, { tolerance: 0.00001 }).correct, true);
assert.equal(gradeNumericAnswer("0.181", 0.181, { tolerance: 0.003 }).correct, true);
assert.equal(gradeNumericAnswer("0.20", 0.181, { tolerance: 0.003 }).correct, false);
console.log("grading-check: ok");