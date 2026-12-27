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
import { colligativePropertiesProblems } from "../content/problems/colligative-properties";
import { lightAndSpectraProblems } from "../content/problems/light-and-spectra";
import { nuclearDecayProblems } from "../content/problems/nuclear-decay";
import { molecularOrbitalsProblems } from "../content/problems/molecular-orbitals";
import { coordinationChemistryProblems } from "../content/problems/coordination-chemistry";
import { unitCellsProblems } from "../content/problems/unit-cells";
import { ratesAndEnergyProblems } from "../content/problems/rates-and-energy";
import { phNeutralizationProblems } from "../content/problems/ph-neutralization";
import { electrolysisProblems } from "../content/problems/electrolysis";
import { stereochemistryProblems } from "../content/problems/stereochemistry";
import { biomoleculesProblems } from "../content/problems/biomolecules";
import { challengeProblems } from "../content/problems/challenges";
import { phaseEnergyProblems } from "../content/problems/phase-energy";
import { mechanismProblems } from "../content/problems/reaction-mechanisms";
import { conformationProblems } from "../content/problems/conformations";
import { organicReactionProblems } from "../content/problems/organic-reactions";
import { raoultsLawProblems } from "../content/problems/raoults-law";
import { effusionProblems } from "../content/problems/effusion";
import { vaporPressureProblems } from "../content/problems/vapor-pressure";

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
      "Allowed quantum numbers",
      "Ground state of sulfur",
      "Counting d orbitals",
      "Unpaired electrons in nitrogen",
      "Subshells of the fourth shell",
      "Finding a half-filled subshell",
      "Removing electrons from iron",
      "An impossible orbital label",
    ],
  },
  {
    problems: solutionsConcProblems,
    titles: [
      "Molarity from a salt mass",
      "Diluting hydrochloric acid",
      "Which quantity is molarity?",
      "Neutralizing a diprotic acid",
      "Mass percent in a salt solution",
      "Choosing a stock volume",
      "Mass of silver chloride",
      "Ethanol concentration",
    ],
  },
  {
    problems: periodicTrendsProblems,
    titles: [
      "Radius across period 3",
      "First ionization energy in period 4",
      "Comparing bond polarities",
      "Radii of ten-electron ions",
      "Sodium’s second ionization",
      "Shells and atomic size",
      "Ranking metallic character",
      "Electron affinity of chlorine and fluorine",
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
      "Moles in a four-liter sample",
      "Pressure in a rigid vessel",
      "Molar volume at 0 °C",
      "Nitrogen’s partial pressure",
      "An isothermal expansion",
      "Comparing molecular speeds",
      "Gas from carbonate decomposition",
      "Ammonia near condensation",
    ],
  },
  {
    problems: phaseDiagramsProblems,
    titles: [
      "Coexistence at a triple point",
      "The melting curve of ice",
      "Ranking boiling points",
      "Crossing the vaporization curve",
      "Water’s surface tension",
      "Below a sublimation curve",
      "Conductivity in solids",
      "Beyond the critical point",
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
      "Manganese in permanganate",
      "Chromium in dichromate",
      "A balanced reduction half-reaction",
      "Water in the permanganate equation",
      "Identifying an oxidizing agent",
      "Chlorine disproportionation",
      "An iron(II) titration",
      "Tracking sulfur in a reaction",
    ],
  },
  {
    problems: qualitativeCationsProblems,
    titles: [
      "An intense yellow flame",
      "A chloride precipitate in ammonia",
      "Reactivity in group 1",
      "A chloride that dissolves on heating",
      "Adding ammonia to copper(II)",
      "Solubility of four salts",
      "Selective sulfide precipitation",
      "Zinc and copper displacement",
    ],
  },
  {
    problems: labSafetyErrorProblems,
    titles: [
      "Recognizing an unsafe dilution",
      "Significant figures on a balance",
      "Magnitude of percent error",
      "Comparing volume units",
      "Transferring a precise volume",
      "Mean of four masses",
      "Responding to an unreadable label",
      "Spread in repeated readings",
    ],
  },
  {
    problems: rateLawsProblems,
    titles: [
      "Rate law for nitrogen dioxide",
      "Units of a third-order rate constant",
      "First-order half-life",
      "Time to reach one quarter",
      "A pre-equilibrium mechanism",
      "Catalysts and activation energy",
      "A constant consumption rate",
      "Order from initial rates",
    ],
  },
  {
    problems: gibbsSpontaneityProblems,
    titles: [
      "Entropy of phase transitions",
      "Computing standard Gibbs energy",
      "Criterion for a spontaneous reaction",
      "Temperature range for product favorability",
      "Entropy of a perfect crystal",
      "From standard Gibbs energy to log K",
      "Freezing below the melting point",
      "Spontaneous at every temperature",
    ],
  },
  {
    problems: weakAcidsProblems,
    titles: [
      "Acid dissociation expression",
      "Estimating the pH of a weak acid",
      "Percent ionization",
      "Two steps of a diprotic acid",
      "The pOH of water",
      "When the formic acid approximation fails",
      "The conjugate base of HF",
      "Acid strength at equal concentrations",
    ],
  },
  {
    problems: buffersProblems,
    titles: [
      "Recognizing a buffer pair",
      "Henderson–Hasselbalch pH",
      "When buffer capacity is greatest",
      "Diluting a buffer at fixed ratio",
      "A change in dissolved carbon dioxide",
      "Forming a buffer by partial neutralization",
      "Inferring pKₐ from a buffer",
      "Common-ion effect on weak acid",
    ],
  },
  {
    problems: acidBaseTitrationsProblems,
    titles: [
      "Strong acid at equivalence",
      "One third of the way to equivalence",
      "Halfway to equivalence",
      "Weak acid at equivalence",
      "Finding the required titrant volume",
      "Matching an indicator to a curve",
      "Three quarters of the way to equivalence",
      "Comparing pH jumps",
    ],
  },
  {
    problems: solubilityKspProblems,
    titles: [
      "Solubility product of AgCl",
      "Molar solubility of PbI₂",
      "Extra chloride and silver solubility",
      "Dissolving calcium fluoride",
      "Precipitation and the ion product",
      "Silver ion concentration in brine",
      "Comparing unlike salt formulas",
      "Which chloride appears first?",
    ],
  },
  {
    problems: functionalGroupsProblems,
    titles: [
      "Choosing an alkane parent",
      "Functional group in ethanol",
      "Priority in suffix naming",
      "Naming a three-carbon alcohol",
      "Distinguishing carbonyl groups",
      "Same formula, different connections",
      "Reading a broad IR band",
      "Two substituents on benzene",
    ],
  },
  {
    problems: orgMechanismsProblems,
    titles: [
      "Choosing an SN2 pathway",
      "Inversion at a stereocenter",
      "A tertiary substrate with a strong base",
      "Drawing the first arrows in HBr addition",
      "Geometry of an E2 reaction",
      "Halides in a protic solvent",
      "Stabilization of alkyl carbocations",
      "Carbonyl activation in ester hydrolysis",
    ],
  },
  {
    problems: nernstProblems,
    titles: [
      "Cell potential and Gibbs energy",
      "Voltage of a zinc–copper cell",
      "From potential to log K",
      "Changing the copper ion concentration",
      "Finding a concentration cell cathode",
      "Recovering concentration from voltage",
      "Which cell quantity stays constant?",
      "Voltage across two silver electrodes",
    ],
  },
  {
    problems: equilibriumProblems,
    titles: [
      "Writing Kc for nitrogen dioxide",
      "Solids in a pressure equilibrium",
      "Kc from measured concentrations",
      "Kp from partial pressures",
      "Net direction from Q and K",
      "Reversing a reaction",
      "Halving a reaction",
      "Equilibrium concentration of HI",
      "Dimerization and a quadratic",
      "Percent change in an ICE table",
      "Temperature and exothermic reactions",
      "Expanding a gas mixture",
      "Converting Kc when Δn = 0",
      "Converting Kc for ammonia synthesis",
      "Reaction quotient for methanol",
      "Choosing a valid approximation",
      "A disturbance in iron thiocyanate",
      "Phosphorus pentachloride dissociation",
      "Combining two equilibria",
      "A catalyst at equilibrium",
    ],
  },
  {
    problems: colligativePropertiesProblems,
    titles: [
      "The denominator in molality",
      "Equal masses in water",
      "Reading a freezing point",
      "Association and an apparent molar mass",
      "A membrane with two solutes",
    ],
  },
  {
    problems: lightAndSpectraProblems,
    titles: [
      "Photon energy and wavelength",
      "The Balmer series limit",
      "Subshell areas",
      "Two cuvette lengths",
      "Recovering a stock concentration",
    ],
  },
  {
    problems: nuclearDecayProblems,
    titles: [
      "The daughter after positron emission",
      "Balancing a decay sequence",
      "A fractional half-life",
      "The effect of a background count",
      "Two nuclides in one count rate",
    ],
  },
  {
    problems: molecularOrbitalsProblems,
    titles: [
      "One antibonding electron",
      "Comparing oxygen bond lengths",
      "A magnetic boron molecule",
      "Ionizing a triple bond",
      "Equal bond order, different magnetism",
    ],
  },
  {
    problems: coordinationChemistryProblems,
    titles: [
      "Charging the inner sphere",
      "Counting donor atoms",
      "An octahedral d⁴ ion",
      "How many octahedral isomers?",
      "Crystal field energy of d⁴",
    ],
  },
  {
    problems: unitCellsProblems,
    titles: [
      "Sites on a cell boundary",
      "Reading a binary formula",
      "A metal’s face diagonal",
      "Nearest neighbors in close packing",
      "Inferring a molar mass",
    ],
  },
  {
    problems: ratesAndEnergyProblems,
    titles: [
      "Two rates for one reaction",
      "Average or instantaneous?",
      "Read the reverse barrier",
      "An intermediate on a pathway",
      "Reading barriers relative to a valley",
    ],
  },
  {
    problems: phNeutralizationProblems,
    titles: [
      "Two pH units apart",
      "Reading a hydroxide formula",
      "How much acid is left?",
      "A warm neutral solution",
      "Beyond the dilution shortcut",
    ],
  },
  {
    problems: electrolysisProblems,
    titles: [
      "Identifying the cathode",
      "Nickel from a constant current",
      "Two cells in series",
      "Current lost to a side reaction",
      "A sequence of two reductions",
    ],
  },
  {
    problems: stereochemistryProblems,
    titles: [
      "Four different substituents",
      "A tie between carbons",
      "Read the Fischer cross",
      "Halogens across a double bond",
      "When the two ends match",
    ],
  },
  {
    problems: biomoleculesProblems,
    titles: [
      "From nucleoside to nucleotide",
      "The surface of a soluble protein",
      "Water in a peptide formula",
      "Charge on a short peptide",
      "Choosing the interval for pI",
    ],
  },
  {
    problems: challengeProblems,
    titles: [
      "Two carbonates, one gas",
      "Trace an electron through two photons",
      "The price of pairing a d electron",
      "Missing cations in a cubic solid",
      "Infer entropy from two experiments",
      "A colored product changes the baseline",
      "Re-equilibration after compression",
      "Find equivalence from two pH readings",
      "A solubility product from a cell voltage",
      "How selective is the first precipitate?",
      "Reconstruct a peptide from fragments",
      "Separate two overlapping decay signals",
      "A blank and a back titration",
      "Dissolution in a fixed-pH buffer",
      "Two routes to one substitution product",
    ],
  },
  {
    problems: phaseEnergyProblems,
    titles: [
      "Interpret a horizontal segment",
      "A change in heater power",
      "Melting entropy",
      "A solid left at equilibrium",
      "Two insulated expansions",
    ],
  },
  {
    problems: mechanismProblems,
    titles: [
      "What cancels from the sum?",
      "An unseen pool",
      "A fast dimerization",
      "A branching probability",
      "Effective order at the crossover",
    ],
  },
  {
    problems: conformationProblems,
    titles: [
      "Count the π bonds",
      "Two staggered choices",
      "A ring flip at one site",
      "A chair with three substituents",
      "An axial energy penalty",
    ],
  },
  {
    problems: organicReactionProblems,
    titles: [
      "The carbon in a tetrahedral intermediate",
      "A primary alcohol from carbon addition",
      "Label the ester oxygen",
      "Compare two phenoxide ions",
      "Rate and direction on a benzene ring",
    ],
  },
  {
    problems: raoultsLawProblems,
    titles: [
      "A target total pressure",
      "Molar mass from a pressure drop",
      "What the vapor holds",
      "Counting particles in four solutions",
      "From vapor back to liquid",
    ],
  },
  {
    problems: effusionProblems,
    titles: [
      "Two speeds at one temperature",
      "A slower effusing gas",
      "Matching helium’s speed",
      "First through the pinhole",
      "Pressure and molar mass together",
    ],
  },
  {
    problems: vaporPressureProblems,
    titles: [
      "A doubled vapor pressure",
      "From boiling point to room temperature",
      "Reading the slope",
      "Squeezing the vapor",
      "Does any liquid remain?",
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
    if (Number(p.id.split("-").at(-1)) !== i + 1) throw new Error("Out-of-order problem " + p.id);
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
