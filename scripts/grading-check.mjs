import assert from "node:assert/strict";

import { gradeNumericAnswer } from "../src/lib/grading.ts";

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
assert.equal(
  gradeNumericAnswer("1.6 M", 1.6, { answerUnit: "M", requireUnit: true }).correct,
  true,
);
assert.equal(gradeNumericAnswer("1.6M", 1.6, { answerUnit: "M", requireUnit: true }).correct, true);
assert.equal(
  gradeNumericAnswer("0.02M", 0.02, { answerUnit: "M", requireUnit: false }).correct,
  true,
);
assert.equal(
  gradeNumericAnswer("0.30atm", 0.3, { answerUnit: "atm", requireUnit: false }).correct,
  true,
);
assert.equal(
  gradeNumericAnswer("1.6 mol/L", 1.6, { answerUnit: "M", requireUnit: true }).correct,
  true,
);
assert.equal(
  gradeNumericAnswer("1.6 mol L^-1", 1.6, { answerUnit: "M", requireUnit: true }).correct,
  true,
);
assert.equal(
  gradeNumericAnswer("1.6 mol·L⁻¹", 1.6, { answerUnit: "M", requireUnit: true }).correct,
  true,
);
assert.equal(
  gradeNumericAnswer("1.6 m", 1.6, { answerUnit: "M", requireUnit: true }).correct,
  false,
);
assert.equal(gradeNumericAnswer("1.6", 1.6, { answerUnit: "M", requireUnit: true }).correct, false);
assert.equal(gradeNumericAnswer("5.9e-5", 0.000059, { tolerance: 0.00001 }).correct, true);
assert.equal(gradeNumericAnswer("0.181", 0.181, { tolerance: 0.003 }).correct, true);
assert.equal(gradeNumericAnswer("0.20", 0.181, { tolerance: 0.003 }).correct, false);
const small = { answerUnit: "M", tolerance: 1e-10 };
for (const str of ["9.0×10⁻⁹ M", "9 × 10^−9 mol/L", "9*10^-9M", "9e-9 M"]) {
  assert.equal(gradeNumericAnswer(str, 9e-9, small).correct, true, str);
}
assert.equal(gradeNumericAnswer("0", 9e-9).correct, false);
assert.equal(gradeNumericAnswer("1x10^", 1).invalidFormat, true);
assert.equal(gradeNumericAnswer("5.15", 5.14, { tolerance: 0.01 }).correct, true);
assert.equal(gradeNumericAnswer("2.999", 3, { tolerance: 0 }).correct, false);
assert.equal(gradeNumericAnswer("2 m/s", 2, { answerUnit: "M/s" }).correct, false);
assert.equal(gradeNumericAnswer("2 mol L⁻¹ s⁻¹", 2, { answerUnit: "M/s" }).correct, true);
for (const [unit, formats] of [
  ["J/(mol·K)", ["J mol⁻¹ K⁻¹", "J/(mol K)", "J/mol/K"]],
  ["μM/s", ["µM/s", "uM/s", "μM s⁻¹"]],
  ["°C", ["°C", "deg C", "Celsius"]],
  ["V", ["volts", "V"]],
  ["L", ["litres", "liter"]],
  ["mV", ["mV"]],
]) {
  for (const format of formats)
    assert.equal(gradeNumericAnswer("2 " + format, 2, { answerUnit: unit }).correct, true, format);
}
for (const [unit, other] of [
  ["M/s", "m/s"],
  ["mL", "ML"],
  ["mV", "MV"],
  ["μM/s", "µm/s"],
  ["°C", "K"],
]) {
  assert.equal(
    gradeNumericAnswer("2 " + other, 2, { answerUnit: unit }).invalidFormat,
    true,
    other,
  );
}
console.log("grading-check: ok");
