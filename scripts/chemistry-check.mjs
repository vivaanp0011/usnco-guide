import assert from "node:assert/strict";
import { elements, findElements } from "../content/elements.ts";
import { analyzeFormula } from "../src/lib/formula.ts";
import {
  chairSite,
  competingPaths,
  heatingState,
  concentrationCell,
  hydrogenLine,
  occupancy,
  octahedral,
  oxygenIon,
  remainingFraction,
  reversiblePair,
  strongAcidPH,
  titrationPH,
} from "../src/lib/chemistry.ts";
import { practiceProblems } from "../src/lib/practice-bank.ts";
import { gradeProblem } from "../src/lib/grading.ts";
import { examIds, scoreSheet } from "../src/lib/paper-practice.ts";

function near(actual, expected, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + " differs from " + expected);
}

// Regression cases for data that can look plausible even with a wrong exponent,
// stoichiometric multiplier or unit conversion. Compute from the prompt values,
// independently of the stored answer and its worked solution.
const { log, log10, sqrt, cbrt } = Math;
const aceticKa = 1.8e-5;
const pH = (c) => -log10(c);
const gas = 0.08206;
const cellMassPerO = (6.141 * 420e-10 ** 3 * 6.022e23) / 4;
const iron = (cellMassPerO - 16) / 55.85;
const bufferRatio = 10 ** (5.277 - 4.323);
const gasMoles = 0.98472 / (gas * 300);
const calculatedAnswers = {
  // Cis and trans are the two inequivalent angles for the second ligand.
  "cc-04": new Set([90, 90, 90, 90, 180]).size,
  "pd-06": Number(40 <= 50) + Number(40 >= 50), // Below the triple point, 40 mmHg is off the coexistence curve.
  "qn-04": Math.min(7 - 4, 10 - 7),
  "rb-06": (Math.abs(-1 - 0) + Math.abs(1 - 0)) / 2,
  "st-05": 2 ** 2 - 1, // two configurations describe the same meso compound
  "heat-02": 3 / 2,
  "heat-03": 8680 / (36.85 + 273.15),
  "heat-04": 30 - (80 * 4.18 * 20 - 30 * 2.1 * 10) / 334,
  "mech-02": 0.024 / (2 + 6),
  "mech-04": (3 * 12) / 80,
  "mech-05": 4 / 3 / (1 / 2),
  "chair-01": 1 + 2,
  "chair-04": Math.min(2, 1),
  "chair-05": 19 - 7,
  "tit-03": 4.75 + log10(1),
  "tit-05": (25 * 0.1) / 0.05,
  "tit-07": 4.74 + log10(0.75 / 0.25),
  "bio-03": 5 * 75.1 - 4 * 18,
  "bio-04": 1 - 1 - 2 + 1,
  "bio-05": (8.9 + 10.7) / 2,
  "buf-02": pH(aceticKa) + log10(0.18 / 0.12),
  "buf-06": pH((aceticKa * (50 * 0.2 - 50 * 0.12)) / (50 * 0.12)),
  "mix-01": (100 * 106 * (3.58 - gasMoles * 84)) / (106 - 84) / 3.58,
  "mix-02": 1240 / (13.6 / 4 - 2.856 + 0.9671),
  "mix-03": 2 * (175 - 220),
  "mix-04": 100 * (2 / iron - 2),
  "mix-05": (-(150 * 4 + 50) * 3.2) / 0.04 / 298 + 8.314 * log(1e5),
  "mix-06": (180 * log(0.1)) / log((0.72 - 0.3) / (1.14 - 0.3)),
  "mix-07": 2 + (sqrt(33) - 1) / 8,
  "mix-08": (0.1 * (30 * bufferRatio - 30)) / (bufferRatio - 3) / 25,
  "mix-09": 0.1 * 0.01 * 10 ** (-0.399 / 0.05916),
  "mix-10": 100 * (1 - (80 * (2e-8 / sqrt(2.5e-10 / ((0.01 * 50) / 80)))) / (50 * 0.02)),
  "mix-11": (3 * 2 - 2) * 2 ** 2,
  "mix-12": 60 + 400 / 64 + 600 / 4,
  "mix-13": (((100 * (30 - 8.4) * 1e-4 * 4) / 2) * 100.09) / 0.5,
  "mix-14": cbrt((1e-9 * (1 + 10 ** (4 - 3)) ** 2) / 4),
  "mix-15": 100 * (1 - 0.5 / (1 + (3 * 0.6) / 0.4)),
  "cp-01": 0.12 / 0.24,
  "cp-03": (-1.86 * 3 * 0.02) / 0.25,
  "cp-05": ((1.477 * 0.5) / (gas * 300) - 1.8 / 180) / 0.01,
  "cc-01": 2 + 1,
  "cc-05": 180 - 230,
  "el-02": ((3 * 20 * 60) / 96485 / 2) * 58.69,
  "el-03": (2.16 / 108 / 3) * 27,
  "el-04": (100 * 2 * 2.54) / 63.5 / (9650 / 96500),
  "el-05": 3 - (386 / 96.5 - 1.5) / 2,
  "eh-02": 29.7 * 46,
  "eh-03": -393.5 + 283,
  "eh-05": 100 * 4.18 * (22 - 20),
  "eh-07": (92 * 3) / 3,
  "eq-03": 0.4 ** 2 / 0.05 ** 2,
  "eq-04": 0.8 ** 2 / 0.2,
  "eq-06": 1 / 4,
  "eq-07": sqrt(1e4),
  "eq-08": ((2 * 0.8 + 0.4) * sqrt(36)) / (2 + sqrt(36)),
  "eq-09": 1.5 - (-1 + sqrt(1 + 4 * 8 * 1.5)) / 16,
  "eq-13": 64 * (gas * 298) ** 0,
  "eq-14": 0.1 / (0.0821 * 500) ** 2,
  "eq-15": 0.5 / (1 * 2 ** 2),
  "eq-18": (sqrt(0.04 ** 2 + 4 * 0.04) - 0.04) / 2,
  "thm-02": -110 + 298 * 0.2,
  "thm-06": 5700 / (8.314 * 298 * log(10)),
  "ig-01": 4 / (gas * 298),
  "ig-02": (0.2 * gas * 400) / 2,
  "ig-03": 0.5 * 22.4,
  "ig-05": (0.1 * gas * 300) / 6,
  "ig-07": (100 * 2.24) / 22.4,
  "lse-03": (100 * (2.5 - 2.38)) / 2.5,
  "lse-06": (5.12 + 5.18 + 5.15 + 5.11) / 4,
  "lv-08": (8 + 2 * 7 - 4 - 2 * 6) / 2,
  "spec-02": 1240 / (13.6 / 4),
  "spec-04": 0.28 / 2 / 0.7,
  "spec-05": (((-log10(0.25) - 0.02) / 2400) * 50) / 2,
  "mm-01": 88 / 44,
  "mm-02": (18.9 / 18) * 6.02214076e23,
  "mm-03": (3 * 2) / 2,
  "mm-05": 0.25 * 111,
  "mm-06": (100 * 0.68) / 0.8,
  "mm-08": (11 / 44) * 3 * 22.4,
  "mo-01": (8 - 3) / 2,
  "mo-04": (7 - 2) / 2,
  "nernst-02": 1.1 - (0.0592 / 2) * log10(1 / 0.1),
  "nernst-03": (2 * 0.76) / 0.0592,
  "nernst-06": 10 ** ((2 * (1.04 - 1.1)) / 0.0592),
  "nernst-08": 0.0592 * log10(1 / 0.01),
  "dec-02": 126 - 2 - 1,
  "dec-03": 100 * 2 ** (-15 / 10),
  "dec-05": (300 - 800 / 2) / (1 / 4 - 1 / 2),
  "ph-02": 14 - pH(0.0015 * 2),
  "ph-03": pH((25 * 0.16 - 15 * 0.2) / (25 + 15)),
  "ph-05": pH((1e-7 * (1 + sqrt(5))) / 2),
  "kin-03": log(2) / 0.0693,
  "kin-04": -log(0.25) / 0.23,
  "kin-07": (0.8 - 0.2) / 300,
  "re-01": 0.024 / 3,
  "re-03": 64 + 18,
  "re-05": 36 - (47 - 72),
  "rb-07": (25 * 0.02) / 5 / 0.01,
  "ksp-02": cbrt(1.4e-8 / 4),
  "ksp-04": cbrt(3.9e-11 / 4),
  "ksp-06": 1.8e-10 / 0.01,
  "sc-01": 5.85 / 58.5 / 0.5,
  "sc-02": (25 * 6) / 300,
  "sc-04": (20 * 0.25 * 2) / (0.5 * 2),
  "sc-05": 0.15 * 250,
  "sc-07": 0.05 * 0.2 * 143,
  "rao-01": (60 - 28.4) / (95.1 - 28.4),
  "rao-02": 12.2 / (((100 / 78.11) * (95.1 - 88.3)) / 88.3),
  "rao-05": 0.5 / 95.1 / (0.5 / 95.1 + 0.5 / 28.4),
  "eff-01": sqrt((32.07 + 2 * 16) / 4.003),
  "eff-02": 28.02 / 0.468 ** 2,
  "eff-03": (100 * 32) / 4.003,
  "eff-04": 1 / sqrt(2.016) / (1 / sqrt(2.016) + 1 / sqrt(4.028)),
  "vp-01": (8.314 * log(2)) / (1 / 293.15 - 1 / 303.15) / 1000,
  "vp-02": 760 * Math.exp((-31000 / 8.314) * (1 / 298.15 - 1 / 353.15)),
  "vp-05": 0.02 - ((149 / 760) * 2) / (gas * 333.15),
  "uc-01": 1 / 4,
  "uc-03": (408 * sqrt(2)) / 4,
  "uc-05": (6 * 400e-10 ** 3 * 6.022e23) / 4,
  "wac-02": pH(sqrt(0.1 * 1e-5)),
  "wac-03": (100 * 0.001) / 0.1,
  "wac-05": pH(sqrt(1e-14)),
  "wac-06": pH((sqrt(1.8e-4 ** 2 + 4 * 1.8e-4 * 0.05) - 1.8e-4) / 2),
};
assert.deepEqual(
  Object.keys(calculatedAnswers).sort(),
  practiceProblems
    .filter((p) => p.type === "numeric")
    .map((p) => p.id)
    .sort(),
  "Every numeric practice problem needs a calculation",
);
for (const [id, value] of Object.entries(calculatedAnswers)) {
  const item = practiceProblems.find((p) => p.id === id);
  assert.equal(item?.type, "numeric", id);
  assert.ok(gradeProblem(item, String(value)).correct, id + " should accept " + value);
  assert.ok(!gradeProblem(item, String(value * 10)).correct, id + " accepts a factor-of-ten error");
}
console.log("Checked " + Object.keys(calculatedAnswers).length + " independent numerical answers.");

assert.equal(elements.length, 118);
assert.equal(new Set(elements.map((e) => e.symbol)).size, 118);
assert.equal(new Set(elements.map((e) => [e.row, e.column].join("/"))).size, 118);
assert.deepEqual(
  [1, 2, 3, 4, 5, 6, 7].map((i) => elements.filter((e) => e.period === i).length),
  [2, 8, 8, 18, 18, 32, 32],
);
for (const [query, symbol, group] of [
  ["26", "Fe", 8],
  ["He", "He", 18],
  ["Cl", "Cl", 17],
  ["sodium", "Na", 1],
  ["Aluminium", "Al", 13],
  ["Caesium", "Cs", 1],
  ["tungsten", "W", 6],
  ["lanthanum", "La", null],
  ["Og", "Og", 18],
]) {
  const result = findElements(query)[0];
  assert.equal(result?.symbol, symbol);
  assert.equal(result.group, group);
}
assert.equal(findElements("not-an-element").length, 0);
for (const element of elements) {
  const { terms, total } = analyzeFormula(element.symbol);
  assert.equal(terms.length, 1);
  assert.equal(terms[0].count, 1);
  assert.equal(total, element.mass === null ? null : Number(element.mass));
}
for (const [source, counts, mass] of [
  ["H2O", { H: 2, O: 1 }, 18.016],
  ["CO", { C: 1, O: 1 }, 28.01],
  ["Co", { Co: 1 }, 58.93],
  ["Ca(OH)₂", { Ca: 1, O: 2, H: 2 }, 40.08 + 2 * (16 + 1.008)],
  ["(NH4)2HPO4", { N: 2, H: 9, P: 1, O: 4 }, 2 * 14.01 + 9 * 1.008 + 30.97 + 4 * 16],
  ["CuSO4.5H2O", { Cu: 1, S: 1, O: 9, H: 10 }, 63.55 + 32.07 + 9 * 16 + 10 * 1.008],
  ["Fe₂(SO₄)₃ · 9H₂O", { Fe: 2, S: 3, O: 21, H: 18 }, 2 * 55.85 + 3 * 32.07 + 21 * 16 + 18 * 1.008],
  ["[Co(NH3)6]Cl3", { Co: 1, N: 6, H: 18, Cl: 3 }, 58.93 + 6 * 14.01 + 18 * 1.008 + 3 * 35.45],
]) {
  const parsed = analyzeFormula(source);
  assert.deepEqual(
    Object.fromEntries(parsed.terms.map((t) => [t.element.symbol, t.count])),
    counts,
  );
  near(parsed.total, mass);
}
assert.equal(analyzeFormula("TcO2").total, null);
for (const bad of [
  "",
  "H0",
  "Au01",
  "H9999",
  "Xx",
  "CuSO4·",
  "()",
  "Na Cl",
  "H2O+",
  "2H2O",
  "co",
  "OH)",
  "((OH)",
  "Ca[OH)",
  "H2O··H2O",
  "K0.5O",
  "(((((((N)))))))",
  "((H999)999)999",
  "C".repeat(121),
]) {
  assert.throws(() => analyzeFormula(bad), Error, bad);
}
console.log("Element positions, case sensitivity, group counts, hydrates and molar masses passed.");

// Physical invariants for the ranges exposed by the simulators.
for (const order of [0, 1, 2]) {
  near(remainingFraction(order, 0), 1);
  near(remainingFraction(order, 1), 0.5);
  assert.ok(remainingFraction(order, 8) >= 0);
}
near(remainingFraction(1, 3), 0.125);
near(remainingFraction(2, 3), 0.25);
for (const initial of [0, 0.42, 1])
  for (const k of [0.1, 1, 4, 20]) {
    near(reversiblePair(initial, k, 0, 1).b, initial);
    for (const speed of [1, 3]) {
      const { a, b, forward, reverse } = reversiblePair(initial, k, 200, speed);
      near(a + b, 1);
      near(b / a, k);
      near(forward, reverse);
    }
    near(reversiblePair(initial, k, 5, 3).b, reversiblePair(initial, k, 15, 1).b);
  }
for (const pKa of [3, 4.74, 5, 6.5]) {
  let prev = -1;
  for (let i = 0; i <= 500; i++) {
    const v = i / 10;
    const p = titrationPH(v, pKa);
    const h = 10 ** -p;
    assert.ok(p > prev, "pH did not rise");
    const anion = (0.1 * 25) / (25 + v) / (1 + h * 10 ** pKa);
    near(h + (0.1 * v) / (25 + v), anion + 1e-14 / h);
    prev = p;
  }
  near(titrationPH(12.5, pKa), pKa, 0.03);
  assert.ok(titrationPH(25, pKa) > 7);
}
near(strongAcidPH(0), 7);
for (const excess of [1e-14, 1e-10, 1e-8, 1e-6, 0.1]) {
  const acid = strongAcidPH(excess);
  near(acid + strongAcidPH(-excess), 14);
  const h = 10 ** -acid;
  near(h - 1e-14 / h, excess, 1e-15);
}
near(concentrationCell(0.1, 0.1), 0);
near(concentrationCell(0.01, 1), 0.05916);
near(concentrationCell(1, 0.01), -0.05916);
near(hydrogenLine(3, 2).nm, 656.5, 0.3);
near(hydrogenLine(4, 2).ev, hydrogenLine(4, 3).ev + hydrogenLine(3, 2).ev);
assert.deepEqual(occupancy(3, 4), [2, 1, 1]);
for (const [charge, order, unpaired] of [
  [1, 2.5, 1],
  [0, 2, 2],
  [-1, 1.5, 1],
  [-2, 1, 0],
]) {
  const ion = oxygenIon(charge);
  near(ion.order, order);
  assert.equal(ion.unpaired, unpaired);
}
for (const strong of [false, true])
  for (let d = 0; d <= 10; d++) {
    const config = octahedral(d, strong);
    assert.equal(
      [...config.t2g, ...config.eg].reduce((n, e) => n + e, 0),
      d,
    );
    const expected = strong ? [0, 1, 2, 3, 2, 1, 0, 1, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0];
    assert.equal(config.unpaired, expected[d]);
  }
near(heatingState(5).liquid, 0.5);
near(heatingState(5).temperature, 300);
near(heatingState(11).temperature, 350);
for (let i = 0; i <= 110; i++) {
  const q = i / 10;
  const { temperature, liquid } = heatingState(q);
  assert.ok(liquid >= 0 && liquid <= 1);
  assert.ok(i === 0 || temperature >= heatingState(q - 0.1).temperature - 1e-12);
  near(
    40 * (Math.min(temperature, 300) - 250) + 6000 * liquid + 60 * Math.max(0, temperature - 300),
    q * 1000,
  );
}
near(competingPaths(9, 1).intermediate * 1e6, 40);
near(competingPaths(9, 1).productRate * 1e6, 40);
for (const back of [1, 9, 20])
  for (const onward of [1, 3, 20]) {
    const { formation, productRate, returnRate, fraction } = competingPaths(back, onward);
    near(productRate + returnRate, formation);
    near(fraction, productRate / formation);
    near(competingPaths(back * 2, onward * 2).productRate, productRate);
  }
for (const flipped of [false, true]) {
  const axial = (i) => Number(chairSite(i, flipped, true).axial);
  assert.equal(axial(0) + axial(1), 1);
  assert.equal(axial(0) + axial(2), flipped ? 0 : 2);
  for (let i = 0; i < 6; i++) {
    const { x, y, z } = chairSite(i, flipped, true);
    const directions = [i + 1, (i + 5) % 6].map((j) => {
      const other = chairSite(j % 6, flipped, true);
      const vector = [other.x - x, other.y - y, other.z - z];
      return vector.map((v) => v / Math.hypot(...vector));
    });
    for (const up of [true, false]) {
      const { dx, dy, dz, axial } = chairSite(i, flipped, up);
      near(Math.hypot(dx, dy, dz), 1);
      assert.equal(dz > 0, up);
      assert.notEqual(chairSite(i, !flipped, up).axial, axial);
      directions.push([dx, dy, dz]);
    }
    for (const [j, v] of directions.entries())
      for (const w of directions.slice(j + 1)) {
        near(
          v.reduce((sum, a, k) => sum + a * w[k], 0),
          -1 / 3,
        );
      }
  }
}
for (const id of examIds) {
  const empty = { answers: "-".repeat(60), flagged: [], timed: false, startedAt: 0 };
  assert.equal(scoreSheet(id, empty).blank, 60);
  const { rows, sections } = scoreSheet(id, empty);
  assert.equal(rows.length, 60);
  assert.equal(sections.length, 10);
  assert.ok(rows.every((row) => /^[A-D]$/.test(row.key)));
  assert.equal(scoreSheet(id, { ...empty, answers: rows.map((r) => r.key).join("") }).score, 60);
}
console.log(
  "Kinetic, equilibrium, acid–base, electrode, orbital, phase, chair and paper invariants passed.",
);
