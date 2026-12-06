import type { Problem } from "@/lib/types";
import { diagnosticQuestions } from "./diagnostic";
import { equilibriumProblems } from "./equilibrium";
import { equilibriumQuizQuestions } from "./equilibrium-quiz";

export const allProblems: Problem[] = [
  ...equilibriumProblems,
  ...diagnosticQuestions,
  ...equilibriumQuizQuestions,
];

export { equilibriumProblems, diagnosticQuestions, equilibriumQuizQuestions };

export function getProblemById(id: string): Problem | undefined {
  return allProblems.find((p) => p.id === id);
}