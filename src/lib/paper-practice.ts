import type { ExamId, ExamSheet } from "./types";

// Choice positions (A = 0) from the final key pages of the ACS releases linked in
// content/exam-practice.ts. Keep the official question text and figures on acs.org.
const choices: Record<ExamId, number[]> = {
  local: [
    3, 1, 0, 2, 3, 2, 3, 1, 0, 2, 0, 1, 1, 2, 3, 1, 0, 0, 2, 0, 3, 0, 2, 1, 3, 1, 3, 1, 3, 2, 0, 3,
    0, 3, 3, 1, 0, 3, 2, 0, 1, 1, 0, 0, 1, 1, 2, 3, 0, 1, 1, 0, 2, 0, 0, 1, 2, 2, 2, 1,
  ],
  previous: [
    2, 2, 3, 2, 1, 1, 1, 1, 3, 2, 0, 2, 2, 0, 2, 1, 1, 3, 1, 0, 0, 0, 0, 1, 3, 2, 2, 2, 3, 0, 1, 3,
    2, 1, 0, 1, 1, 2, 0, 0, 3, 2, 1, 3, 0, 2, 0, 2, 2, 0, 2, 2, 3, 0, 3, 0, 1, 0, 1, 0,
  ],
  national: [
    2, 3, 2, 2, 3, 0, 3, 1, 3, 1, 1, 3, 3, 3, 0, 1, 3, 0, 1, 3, 1, 0, 2, 1, 1, 0, 1, 1, 1, 2, 2, 3,
    0, 0, 1, 1, 2, 2, 1, 3, 1, 0, 3, 3, 1, 2, 1, 3, 0, 0, 2, 3, 3, 0, 1, 0, 0, 2, 2, 3,
  ],
};

export const examIds = ["local", "previous", "national"] as const;
export const minutesFor = (id: ExamId) => (id === "national" ? 90 : 110);

export const paperSections = [
  ["stoichiometry", "Stoichiometry and solutions"],
  ["descriptive", "Descriptive and laboratory chemistry"],
  ["states", "States of matter"],
  ["thermo", "Thermodynamics"],
  ["kinetics", "Kinetics"],
  ["equilibrium", "Equilibrium, acids and bases"],
  ["redox", "Oxidation and reduction"],
  ["atomic", "Atomic structure and periodic trends"],
  ["bonding", "Bonding and molecular structure"],
  ["organic", "Organic chemistry and biochemistry"],
] as const;

export function secondsLeft(id: ExamId, sheet: ExamSheet, now: number) {
  const elapsed = Math.max(0, (sheet.finishedAt ?? now) - sheet.startedAt);
  return Math.max(0, minutesFor(id) * 60 - Math.floor(elapsed / 1000));
}

export function scoreSheet(id: ExamId, sheet: ExamSheet) {
  const rows = choices[id].map((choice, index) => {
    const answer = sheet.answers[index];
    const key = "ABCD"[choice];
    return {
      number: index + 1,
      key,
      answer,
      correct: answer === key,
      flagged: sheet.flagged.includes(index + 1),
    };
  });
  const sections = paperSections.map(([topic, label], i) => {
    const group = rows.slice(i * 6, i * 6 + 6);
    return { topic, label, rows: group, score: group.filter((r) => r.correct).length };
  });
  return {
    rows,
    sections,
    score: rows.filter((r) => r.correct).length,
    blank: rows.filter((r) => r.answer === "-").length,
  };
}
