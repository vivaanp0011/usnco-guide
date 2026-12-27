/** The question each lesson prepares a reader to answer. Also used in search. */
export const objectives: Record<string, string> = {
  "mole-map": "Find a limiting reactant, calculate a yield and recover a formula from composition.",
  "solutions-conc": "Track solute through dilution, mixing and a precipitation reaction.",
  "raoults-law":
    "Predict the vapor pressure of a solution and the makeup of the vapor above two liquids.",
  "quantum-numbers": "Reject impossible quantum numbers and count unpaired electrons in ions.",
  "periodic-trends": "Explain the dips in ionization energy and locate the first core electron.",
  "lewis-vsepr": "Use formal charge and lone pairs to predict molecular shape and polarity.",
  "ideal-gas": "Separate the gases in a mixture on paper and identify an unknown from its density.",
  effusion: "Compare molecular speeds and use effusion times to identify an unknown gas.",
  "phase-diagrams": "Trace a sample across phase boundaries and compare vapor pressures.",
  "vapor-pressure":
    "Use two vapor pressure readings to find an enthalpy of vaporization or a boiling point.",
  "enthalpy-hess": "Turn a calorimeter reading or a set of reactions into an enthalpy change.",
  "gibbs-spontaneity":
    "Find a crossover temperature and decide which direction a mixture will move.",
  "rate-laws": "Infer reaction orders from data and test whether a proposed mechanism fits.",
  "dynamic-equilibrium": "Explain why concentrations stop changing and decide what goes into K.",
  "kc-and-kp": "Convert between concentration and pressure expressions using the ideal gas law.",
  "reaction-quotient": "Predict the direction of a reaction from one snapshot of the mixture.",
  "manipulating-k": "Combine reactions to find an unknown equilibrium constant.",
  "ice-tables": "Set up an equilibrium calculation and reject a physically impossible root.",
  "approximation-checks":
    "Test a small-change estimate and fix it when a coefficient makes it fail.",
  "le-chatelier": "Distinguish the immediate change from the response to a disturbance.",
  "weak-acids": "Calculate pH from acid strength and infer an ionization constant from pH.",
  buffers: "Design a buffer and predict its response to a dose of strong acid or base.",
  "acid-base-titrations": "Choose the right pH calculation for each region of a titration curve.",
  "solubility-ksp":
    "Predict a precipitate and calculate how selectively two ions can be separated.",
  "redox-balancing": "Identify the oxidizing agent and balance electron transfer in acid or base.",
  nernst: "Calculate cell voltage and reverse a concentration cell by diluting one side.",
  "qualitative-cations":
    "Distinguish candidate ions using precipitation, complex formation and other evidence.",
  "lab-safety-error":
    "Choose glassware, separate precision from accuracy and predict the sign of a bias.",
  "functional-groups":
    "Identify functional groups and enumerate isomers without counting a structure twice.",
  "org-mechanisms": "Follow electron pairs and compare substitution and elimination pathways.",
  "colligative-properties":
    "Compare freezing points and osmotic pressures by counting dissolved particles.",
  "light-and-spectra":
    "Read a hydrogen emission line, interpret electron binding energies and use a calibration line.",
  "nuclear-decay":
    "Balance mass and charge numbers, then connect remaining nuclei to measured activity.",
  "molecular-orbitals":
    "Use a molecular orbital diagram to compare the bond lengths and magnetic behavior of diatomics.",
  "coordination-chemistry":
    "Count donor atoms, identify geometric isomers and predict unpaired electrons in metal complexes.",
  "unit-cells":
    "Count atoms shared between cells and connect a crystal’s edge length to its density.",
  "rates-and-energy":
    "Convert species rates into a reaction rate and read forward and reverse barriers from a diagram.",
  "ph-neutralization":
    "Convert concentrations to pH and find the species left after a strong acid and base react.",
  electrolysis:
    "Convert current and time into deposited mass and account for a second ion or a competing current.",
  stereochemistry:
    "Assign R/S and E/Z, tell mirror images from identical structures and find meso compounds.",
  biomolecules:
    "Predict amino acid charge, identify a peptide bond and distinguish a nucleotide from a nucleoside.",
  "phase-energy":
    "Read a heating curve, account separately for warming and melting, and calculate entropy for a reversible transition.",
  "reaction-mechanisms":
    "Eliminate an intermediate, choose between steady state and fast equilibrium and check the limiting cases.",
  conformations:
    "Draw a ring flip, preserve up and down directions and choose the more stable chair.",
  "organic-reactions":
    "Predict what happens when a nucleophile reaches a carbonyl and trace how a substituent affects an aromatic ring.",
};

export const modelNames: Record<string, string> = {
  "mole-map": "Limiting reactants",
  "quantum-numbers": "Orbital filling",
  "lewis-vsepr": "Molecular geometry",
  "ideal-gas": "Gas variables",
  "phase-diagrams": "Phase map",
  "rate-laws": "Rate curves",
  "dynamic-equilibrium": "Reversible reactions",
  "acid-base-titrations": "Titration curve",
  nernst: "Concentration cell",
  "colligative-properties": "Freezing point",
  "light-and-spectra": "Hydrogen emission",
  "molecular-orbitals": "Diatomic orbitals",
  "coordination-chemistry": "Octahedral splitting",
  "unit-cells": "Cubic lattices",
  "rates-and-energy": "Energy profile",
  "ph-neutralization": "Neutralization",
  stereochemistry: "Fischer projections",
  "phase-energy": "Heating curve",
  "reaction-mechanisms": "Competing pathways",
  conformations: "Chair flips",
};
