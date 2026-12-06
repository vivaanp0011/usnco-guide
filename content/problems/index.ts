import type { Problem } from "@/lib/types";
import { diagnosticQuestions } from "./diagnostic";
import { equilibriumProblems } from "./equilibrium";
import { equilibriumQuizQuestions } from "./equilibrium-quiz";
import { rateLawsProblems } from "./rate-laws";
import { gibbsSpontaneityProblems } from "./gibbs-spontaneity";
import { weakAcidsProblems } from "./weak-acids";
import { buffersProblems } from "./buffers";
import { acidBaseTitrationsProblems } from "./acid-base-titrations";
import { solubilityKspProblems } from "./solubility-ksp";
import { functionalGroupsProblems } from "./functional-groups";

export const allProblems: Problem[] = [
  ...equilibriumProblems,
  ...rateLawsProblems,
  ...gibbsSpontaneityProblems,
  ...weakAcidsProblems,
  ...buffersProblems,
  ...acidBaseTitrationsProblems,
  ...solubilityKspProblems,
  ...functionalGroupsProblems,
  ...diagnosticQuestions,
  ...equilibriumQuizQuestions,
];

export {
  equilibriumProblems,
  rateLawsProblems,
  gibbsSpontaneityProblems,
  weakAcidsProblems,
  buffersProblems,
  acidBaseTitrationsProblems,
  solubilityKspProblems,
  functionalGroupsProblems,
  diagnosticQuestions,
  equilibriumQuizQuestions,
};

export function getProblemById(id: string): Problem | undefined {
  return allProblems.find((p) => p.id === id);
}