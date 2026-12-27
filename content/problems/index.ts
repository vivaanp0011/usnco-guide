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
import { colligativePropertiesProblems } from "./colligative-properties";
import { lightAndSpectraProblems } from "./light-and-spectra";
import { nuclearDecayProblems } from "./nuclear-decay";
import { molecularOrbitalsProblems } from "./molecular-orbitals";
import { coordinationChemistryProblems } from "./coordination-chemistry";
import { unitCellsProblems } from "./unit-cells";
import { ratesAndEnergyProblems } from "./rates-and-energy";
import { phNeutralizationProblems } from "./ph-neutralization";
import { electrolysisProblems } from "./electrolysis";
import { stereochemistryProblems } from "./stereochemistry";
import { biomoleculesProblems } from "./biomolecules";
import { challengeProblems } from "./challenges";
import { phaseEnergyProblems } from "./phase-energy";
import { mechanismProblems } from "./reaction-mechanisms";
import { conformationProblems } from "./conformations";
import { organicReactionProblems } from "./organic-reactions";
import { raoultsLawProblems } from "./raoults-law";
import { effusionProblems } from "./effusion";
import { vaporPressureProblems } from "./vapor-pressure";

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
  ...colligativePropertiesProblems,
  ...lightAndSpectraProblems,
  ...nuclearDecayProblems,
  ...molecularOrbitalsProblems,
  ...coordinationChemistryProblems,
  ...unitCellsProblems,
  ...ratesAndEnergyProblems,
  ...phNeutralizationProblems,
  ...electrolysisProblems,
  ...stereochemistryProblems,
  ...biomoleculesProblems,
  ...challengeProblems,
  ...phaseEnergyProblems,
  ...mechanismProblems,
  ...conformationProblems,
  ...organicReactionProblems,
  ...raoultsLawProblems,
  ...effusionProblems,
  ...vaporPressureProblems,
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
  colligativePropertiesProblems,
  lightAndSpectraProblems,
  nuclearDecayProblems,
  molecularOrbitalsProblems,
  coordinationChemistryProblems,
  unitCellsProblems,
  ratesAndEnergyProblems,
  phNeutralizationProblems,
  electrolysisProblems,
  stereochemistryProblems,
  biomoleculesProblems,
  challengeProblems,
  phaseEnergyProblems,
  mechanismProblems,
  conformationProblems,
  organicReactionProblems,
  raoultsLawProblems,
  effusionProblems,
  vaporPressureProblems,
  diagnosticQuestions,
  equilibriumQuizQuestions,
};

export function getProblemById(id: string): Problem | undefined {
  return allProblems.find((p) => p.id === id);
}
