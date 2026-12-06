import type { Problem } from "@/lib/types";
import { diagnosticQuestions } from "./diagnostic";
import { enthalpyHessProblems } from "./enthalpy-hess";
import { equilibriumProblems } from "./equilibrium";
import { equilibriumQuizQuestions } from "./equilibrium-quiz";
import { idealGasProblems } from "./ideal-gas";
import { lewisVseprProblems } from "./lewis-vsepr";
import { phaseDiagramsProblems } from "./phase-diagrams";
import { qualitativeCationsProblems } from "./qualitative-cations";
import { redoxBalancingProblems } from "./redox-balancing";

export const allProblems: Problem[] = [
  ...equilibriumProblems,
  ...lewisVseprProblems,
  ...idealGasProblems,
  ...phaseDiagramsProblems,
  ...enthalpyHessProblems,
  ...redoxBalancingProblems,
  ...qualitativeCationsProblems,
  ...diagnosticQuestions,
  ...equilibriumQuizQuestions,
];

export {
  equilibriumProblems,
  diagnosticQuestions,
  equilibriumQuizQuestions,
  lewisVseprProblems,
  idealGasProblems,
  phaseDiagramsProblems,
  enthalpyHessProblems,
  redoxBalancingProblems,
  qualitativeCationsProblems,
};

export function getProblemById(id: string): Problem | undefined {
  return allProblems.find((p) => p.id === id);
}