/**
 * Regenerate content/problem-titles.ts from ordered title lists per problem bank.
 * Run: npx tsx scripts/build-curated-titles.ts
 */
import { writeFileSync } from "fs";
import { moleMapProblems } from "../content/problems/mole-map";
import { quantumNumbersProblems } from "../content/problems/quantum-numbers";
import { solutionsConcProblems } from "../content/problems/solutions-conc";
import { periodicTrendsProblems } from "../content/problems/periodic-trends";
import { lewisVseprProblems } from "../content/problems/lewis-vsepr";
import { idealGasProblems } from "../content/problems/ideal-gas";
import { phaseDiagramsProblems } from "../content/problems/phase-diagrams";
import { enthalpyHessProblems } from "../content/problems/enthalpy-hess";
import { redoxBalancingProblems } from "../content/problems/redox-balancing";
import { qualitativeCationsProblems } from "../content/problems/qualitative-cations";
import { labSafetyErrorProblems } from "../content/problems/lab-safety-error";
import { rateLawsProblems } from "../content/problems/rate-laws";
import { gibbsSpontaneityProblems } from "../content/problems/gibbs-spontaneity";
import { weakAcidsProblems } from "../content/problems/weak-acids";
import { buffersProblems } from "../content/problems/buffers";
import { acidBaseTitrationsProblems } from "../content/problems/acid-base-titrations";
import { solubilityKspProblems } from "../content/problems/solubility-ksp";
import { functionalGroupsProblems } from "../content/problems/functional-groups";
import { orgMechanismsProblems } from "../content/problems/org-mechanisms";
import { nernstProblems } from "../content/problems/nernst";
import { equilibriumProblems } from "../content/problems/equilibrium";

type Bank = { problems: { id: string }[]; titles: string[] };

const banks: Bank[] = [
  {
    problems: moleMapProblems,
    titles: [
      "Moles of CO₂ from mass",
      "H₂O molecules from mass",
      "H₂O yield from H₂ (excess O₂)",
      "Limiting reactant in Haber mixture",
      "Mass of CaCl₂ for a target amount",
      "Percent yield of AgCl",
      "Empirical formula from mass percent",
      "CO₂ volume from propane combustion",
    ],
  },
  {
    problems: quantumNumbersProblems,
    titles: [
      "Allowed quantum number sets",
      "Maximum electrons in one orbital",
      "Counting orbitals in a subshell",
      "n and l for a given subshell",
      "Electron configuration of a neutral atom",
      "Paramagnetism from electron configuration",
      "Pauli exclusion for two electrons",
      "Orbital diagram for ground-state carbon",
    ],
  },
  {
    problems: solutionsConcProblems,
    titles: [
      "Molarity from solute mass and volume",
      "Dilution to a new concentration",
      "Solution stoichiometry mass to volume",
      "Moles of solute in a diluted sample",
      "Ion concentration from soluble salt",
      "Preparing a stock solution",
      "Serial dilution factor",
      "Precipitation mass from solution molarity",
    ],
  },
  {
    problems: periodicTrendsProblems,
    titles: [
      "Trend in atomic radius across a period",
      "Highest first ionization energy",
      "Electronegativity comparison",
      "Isoelectronic species size order",
      "Group trend in metallic character",
      "Electron affinity sign and trend",
      "Identify the alkali metal from properties",
      "Anomalous ionization energy pattern",
    ],
  },
  {
    problems: lewisVseprProblems,
    titles: [
      "Lewis structure for a polyatomic ion",
      "VSEPR geometry of AB₃",
      "Molecular polarity from geometry",
      "Formal charge on the central atom",
      "Resonance structures count",
      "Bond angle trend (lone pairs)",
      "Electron-domain geometry vs. shape",
      "Exceptions to the octet rule",
    ],
  },
  {
    problems: idealGasProblems,
    titles: [
      "Pressure from moles, volume, and T",
      "Moles of gas in a rigid vessel",
      "Molar volume at STP",
      "Partial pressures in a mixture",
      "Boyle’s law volume change",
      "RMS speed comparison at same T",
      "Gas stoichiometry from decomposition",
      "When the ideal gas law breaks down",
    ],
  },
  {
    problems: phaseDiagramsProblems,
    titles: [
      "Reading phases on a phase diagram",
      "Triple point interpretation",
      "Critical temperature meaning",
      "Slope of solid–liquid line sign",
      "Vapor pressure vs. temperature",
      "Heating curve plateau identity",
      "Sublimation conditions on diagram",
      "Phase change at constant pressure",
    ],
  },
  {
    problems: enthalpyHessProblems,
    titles: [
      "Sign of ΔH for exothermic step",
      "Heat released in combustion",
      "Hess’s law combination of steps",
      "Which process has ΔH > 0",
      "Calorimetry heat capacity",
      "Bond enthalpy estimate for ΔH",
      "Enthalpy stoichiometry scaling",
      "Reversing a reaction and ΔH",
    ],
  },
  {
    problems: redoxBalancingProblems,
    titles: [
      "Oxidation state of Mn in permanganate",
      "Balancing redox in acidic solution",
      "Identify oxidizing agent",
      "Electron transfer in a redox pair",
      "Disproportionation recognition",
      "Half-reaction for acidic medium",
      "Moles electrons from mass of metal",
      "Stoichiometry with redox titration",
    ],
  },
  {
    problems: qualitativeCationsProblems,
    titles: [
      "Flame test color identification",
      "Precipitate with chloride ion",
      "Group reagent for sulfide separation",
      "Ion responsible for brick-red flame",
      "Amphoteric hydroxide behavior",
      "Confirmatory test for copper(II)",
      "Main-group reactivity pattern",
      "Qualitative logic for unknown cation",
    ],
  },
  {
    problems: labSafetyErrorProblems,
    titles: [
      "Safe handling of concentrated acid",
      "Significant figures in a measurement",
      "Percent error from accepted value",
      "Systematic vs. random error",
      "Correct use of a buret reading",
      "Lab notebook units check",
      "Disposal rule for organic waste",
      "Calibration and precision",
    ],
  },
  {
    problems: rateLawsProblems,
    titles: [
      "Rate law from experimental orders",
      "Units of k for an overall order",
      "First-order half-life",
      "Integrated first-order time",
      "Mechanism and rate-determining step",
      "Effect of a catalyst",
      "Zero-order concentration decay",
      "Initial rates method setup",
    ],
  },
  {
    problems: gibbsSpontaneityProblems,
    titles: [
      "Sign of ΔS for gas expansion",
      "ΔG from ΔH and ΔS at fixed T",
      "Temperature where ΔG = 0",
      "Spontaneity from ΔG sign",
      "Coupling unfavorable steps",
      "ΔG° and equilibrium constant link",
      "Entropy change in phase change",
      "Third law entropy reference",
    ],
  },
  {
    problems: weakAcidsProblems,
    titles: [
      "Ka expression for HA dissociation",
      "Weak acid pH (small-x approximation)",
      "Percent ionization of a weak acid",
      "Why Ka2 is negligible for H₂A",
      "pOH of neutral water",
      "Formic acid pH from Ka",
      "Kb of F⁻ from Ka of HF",
      "Strongest weak acid at equal concentration",
    ],
  },
  {
    problems: buffersProblems,
    titles: [
      "Recognizing a buffer pair",
      "Henderson–Hasselbalch pH",
      "When buffer capacity is greatest",
      "Diluting a buffer at fixed ratio",
      "Blood carbonate buffer role",
      "Forming a buffer by partial neutralization",
      "Buffer useful range near pKa",
      "Common-ion effect on weak acid",
    ],
  },
  {
    problems: acidBaseTitrationsProblems,
    titles: [
      "pH at strong acid–strong base equivalence",
      "pH model before weak-acid equivalence",
      "pH at half-equivalence vs pKa",
      "pH at weak-acid equivalence",
      "Equivalence volume (HCl vs NaOH)",
      "Indicator on the steep curve region",
      "Buffer-region pH during titration",
      "Shallowest pH jump near equivalence",
    ],
  },
  {
    problems: solubilityKspProblems,
    titles: [
      "Ksp expression for a salt",
      "Molar solubility from Ksp",
      "Common-ion effect on solubility",
      "CaF₂ solubility calculation",
      "When a precipitate forms (Q vs Ksp)",
      "AgCl solubility in NaCl solution",
      "Comparing solubilities from Ksp",
      "Selective precipitation of ions",
    ],
  },
  {
    problems: functionalGroupsProblems,
    titles: [
      "Identify alcohol vs. ether",
      "IUPAC name for an alkene",
      "Functional group in a carbonyl",
      "Isomer count for a formula",
      "Oxidation level in a carboxylic acid",
      "Characteristic IR region (concept)",
      "Primary vs. secondary alcohol",
      "Aromaticity in a ring structure",
    ],
  },
  {
    problems: orgMechanismsProblems,
    titles: [
      "SN2 stereochemistry outcome",
      "Best nucleophile in protic solvent",
      "E2 vs. SN2 competition",
      "Carbocation stability order",
      "Electrophilic addition to alkene",
      "Grignard reaction functional group",
      "Aromatic substitution directing group",
      "Carbonyl addition mechanism step",
    ],
  },
  {
    problems: nernstProblems,
    titles: [
      "Cell potential under standard conditions",
      "Nernst equation with concentrations",
      "Effect of diluting Cu²⁺ on Ecell",
      "Equilibrium constant from E°cell",
      "Concentration cell direction",
      "pH dependence in a hydrogen electrode",
      "Stoichiometry and coulombs of charge",
      "Which metal displaces another",
    ],
  },
  {
    problems: equilibriumProblems,
    titles: [
      "Kc expression for NO₂/N₂O₄",
      "Kp with CaCO₃ and CaO solids",
      "Kc from HI equilibrium concentrations",
      "Kp from N₂O₄/NO₂ partial pressures",
      "Direction of shift from Q vs K",
      "Equilibrium constant for reversed reaction",
      "K for combined SO₂ oxidation steps",
      "Percent reaction using Kc and ICE",
      "ICE table for 2 A ⇌ B",
      "Five-percent approximation margin",
      "Temperature change and exothermic K",
      "Piston expansion and NO₂ amount",
      "Converting Kc to Kp (Δn = 0)",
      "Converting Kc to Kp (Δn = −2)",
      "Qp from partial pressures (methanol)",
      "When the small-x rule applies",
      "Adding Fe³⁺ to FeSCN²⁺ equilibrium",
      "PCl₅ dissociation (quadratic ICE)",
      "Multiplying constants for coupled equilibria",
      "Catalysts and equilibrium statements",
    ],
  },
];

const titles: Record<string, string> = {};

for (const bank of banks) {
  if (bank.problems.length !== bank.titles.length) {
    throw new Error(
      `Title count mismatch: ${bank.problems[0]?.id?.split("-")[0]} has ${bank.problems.length} problems but ${bank.titles.length} titles`,
    );
  }
  bank.problems.forEach((p, i) => {
    titles[p.id] = bank.titles[i];
  });
}

const keys = Object.keys(titles).sort();
const body = keys.map((k) => `  "${k}": ${JSON.stringify(titles[k])},`).join("\n");

const out = `/** Auto-generated — run npx tsx scripts/build-curated-titles.ts */
export const CURATED_PROBLEM_TITLES: Record<string, string> = {
${body}
};
`;

writeFileSync("content/problem-titles.ts", out);
console.log(`Wrote ${keys.length} curated titles to content/problem-titles.ts`);