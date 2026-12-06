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
import { labSafetyErrorProblems } from "./lab-safety-error";
import { moleMapProblems } from "./mole-map";
import { quantumNumbersProblems } from "./quantum-numbers";
import { solutionsConcProblems } from "./solutions-conc";
import { periodicTrendsProblems } from "./periodic-trends";
import { lewisVseprProblems } from "./lewis-vsepr";
import { idealGasProblems } from "./ideal-gas";
import { phaseDiagramsProblems } from "./phase-diagrams";
import { enthalpyHessProblems } from "./enthalpy-hess";
import { redoxBalancingProblems } from "./redox-balancing";
import { qualitativeCationsProblems } from "./qualitative-cations";
import { orgMechanismsProblems } from "./org-mechanisms";
import { nernstProblems } from "./nernst";

export const allProblems: Problem[] = [
  ...equilibriumProblems,
  ...labSafetyErrorProblems,
  ...moleMapProblems,
  ...quantumNumbersProblems,
  ...solutionsConcProblems,
  ...periodicTrendsProblems,
  ...lewisVseprProblems,
  ...idealGasProblems,
  ...phaseDiagramsProblems,
  ...enthalpyHessProblems,
  ...redoxBalancingProblems,
  ...qualitativeCationsProblems,
  ...rateLawsProblems,
  ...gibbsSpontaneityProblems,
  ...weakAcidsProblems,
  ...buffersProblems,
  ...acidBaseTitrationsProblems,
  ...solubilityKspProblems,
  ...functionalGroupsProblems,
  ...orgMechanismsProblems,
  ...nernstProblems,
  ...diagnosticQuestions,
  ...equilibriumQuizQuestions,
];

export {
  equilibriumProblems,
  labSafetyErrorProblems,
  moleMapProblems,
  quantumNumbersProblems,
  solutionsConcProblems,
  periodicTrendsProblems,
  lewisVseprProblems,
  idealGasProblems,
  phaseDiagramsProblems,
  enthalpyHessProblems,
  redoxBalancingProblems,
  qualitativeCationsProblems,
  orgMechanismsProblems,
  nernstProblems,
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