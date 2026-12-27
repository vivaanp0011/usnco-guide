/** Link to ACS-hosted copies only. Pages are PDF page numbers, including the cover. */
const archive =
  "https://www.acs.org/content/dam/acsorg/education/students/highschool/olympiad/pastexams/";
export const papers = {
  local: { label: "2026 Local", file: "2026-usnco-local-exam.pdf", key: 9 },
  previous: { label: "2025 Local", file: "2025-usnco-local-exam.pdf", key: 8 },
  national: { label: "2026 National I", file: "2026-usnco-national-exam-part-i.pdf", key: 10 },
  written: { label: "2026 National II", file: "2026-usnco-national-exam-part-ii.pdf", key: 19 },
};
export type Paper = keyof typeof papers;
export function paperUrl(id: Paper, page = 1) {
  return archive + papers[id].file + "#page=" + page;
}

type Assignment = [paper: Paper, question: string, page: number, focus: string];
export const examPractice: Record<string, Assignment[]> = {
  "mole-map": [
    ["local", "1", 3, "Name the particle you are counting before converting moles."],
    ["local", "2", 3, "Work backward from isolated mass to theoretical yield."],
    [
      "local",
      "4",
      3,
      "Convert the mass ratio to an atom ratio. Check which multiple of that ratio can actually be a stable liquid hydrocarbon.",
    ],
    [
      "previous",
      "1",
      3,
      "Start with moles of formula units. Count the nitrogen atoms in each unit before applying Avogadro’s constant.",
    ],
    [
      "previous",
      "2",
      3,
      "Use equal masses of the two elements. Convert each to moles before reducing the ratio.",
    ],
    [
      "previous",
      "3",
      3,
      "Balance the reaction using elemental chlorine as a diatomic gas. Convert through moles of aluminum.",
    ],
    [
      "previous",
      "5",
      3,
      "Work back from recovered copper to the amount originally in the ore. Each formula unit of malachite contains two copper atoms.",
    ],
    [
      "national",
      "1",
      3,
      "Work out what fraction of the hydrate’s mass belongs to the anhydrous salt. Account for all five water molecules.",
    ],
    [
      "national",
      "2",
      3,
      "Look at the decrease in moles of gas per reaction. Test both possible limiting reactants before deciding if the starting mixture is unique.",
    ],
    [
      "written",
      "1a",
      3,
      "Use the combustion products to account for carbon and hydrogen. Where did the rest of the mass go?",
    ],
  ],
  "solutions-conc": [
    ["local", "5", 3, "Make an ion inventory before removing any precipitate."],
    [
      "previous",
      "4",
      3,
      "Count iodide from both salts, including the subscript on the calcium salt. Divide the sum by the combined volume.",
    ],
    [
      "national",
      "4",
      3,
      "Use the first gas pressure drop to separate dissolved CO₂ from the amount that reacted with OH⁻. Compare the two experiments at the specified final pressure.",
    ],
    ["national", "5", 3, "Count chloride contributions from each source separately."],
  ],
  "quantum-numbers": [
    ["local", "44", 7, "Test the allowed ranges in order, beginning with the shell."],
    [
      "local",
      "45",
      7,
      "For a one-electron atom, compare principal quantum numbers. For the many-electron atom, consider penetration and the occupied ground-state orbital.",
    ],
    [
      "previous",
      "44",
      6,
      "Count every filled subshell with n = 4, including 4f. A shell can contain several different angular momenta.",
    ],
    ["national", "46", 8, "Compare the proposed excited states to the ground-state boxes."],
  ],
  "periodic-trends": [
    ["local", "43", 7, "Write electron counts next to each ion."],
    [
      "local",
      "46",
      7,
      "Compare positions within each period, then compare the two candidates with filled valence shells.",
    ],
    [
      "previous",
      "43",
      6,
      "Look for the first electron placed in a higher-energy p subshell after the s subshell fills.",
    ],
    [
      "previous",
      "47",
      7,
      "Distinguish attraction for electrons in a bond from the energy released on adding an electron to an isolated atom.",
    ],
    ["national", "43", 8, "Look for paired electrons before trusting the trend across a row."],
    [
      "national",
      "45",
      8,
      "Compare how tightly the metal atoms bind through delocalized electrons. Check any packing argument against the actual structures of these three metals.",
    ],
    [
      "national",
      "47",
      8,
      "Compare how strongly each oxide stabilizes the +4 state. Consider how the lower oxidation states become relatively more favorable near the bottom of the group.",
    ],
  ],
  "lab-safety-error": [
    ["local", "8", 3, "Separate the spread in the readings from the error in their mean."],
    [
      "local",
      "9",
      3,
      "Identify the colored species that remains only after all of the reducing agent has reacted.",
    ],
    [
      "local",
      "10",
      3,
      "Distinguish errors that affect moles from those that affect concentration.",
    ],
    [
      "previous",
      "9",
      3,
      "Consider what a small volume of the final rinse left on the walls would do to the titrant concentration.",
    ],
    [
      "previous",
      "11",
      3,
      "The final concentration depends on one well-defined volume. Which piece is calibrated to contain exactly that volume?",
    ],
    [
      "previous",
      "12",
      3,
      "Compare consecutive masses. A single low reading does not establish that the sample has reached constant mass.",
    ],
    ["national", "8", 4, "Choose a piece of glassware for the measurement that actually matters."],
    [
      "national",
      "11",
      4,
      "Think about both safe heat control during dilution and the difference between the volume of water added and the final solution volume.",
    ],
    [
      "national",
      "12",
      4,
      "Write the measured quantity as acid initially present minus acid left over. Which measurement error makes that difference too large?",
    ],
  ],
  "lewis-vsepr": [
    ["local", "52", 7, "A double bond contributes one direction. Locate the remaining lone pair."],
    [
      "local",
      "53",
      7,
      "Look for resonance structures that delocalize positive charge. Which atoms need aligned p orbitals to support that delocalization?",
    ],
    [
      "previous",
      "49",
      7,
      "A trigonal planar molecule needs three bonding directions in one plane. Check the central atom for lone pairs.",
    ],
    [
      "previous",
      "51",
      7,
      "Draw one valid resonance contributor, then count every nonbonding pair exactly once in that drawing.",
    ],
    [
      "previous",
      "53",
      7,
      "Count electron domains on sulfur after completing the terminal atoms. A double bond counts as one domain.",
    ],
    [
      "national",
      "49",
      8,
      "Count valence electrons first, including any unpaired electron. Identical numbers of attached atoms do not guarantee identical shapes.",
    ],
    ["national", "50", 8, "Assign half of each bond to nitrogen when finding its formal charge."],
    [
      "national",
      "53",
      9,
      "Check the terminal fluorines and the formal charges in each proposed structure. Then assign the local shape at each sulfur separately.",
    ],
  ],
  "ideal-gas": [
    ["local", "13", 4, "Express parts per million as a mole fraction."],
    [
      "local",
      "14",
      4,
      "Hold mean translational kinetic energy fixed. Which molecular mass then produces the largest speed?",
    ],
    [
      "previous",
      "13",
      4,
      "Use the pressure in atmospheres, volume in liters and absolute temperature. Compare the molar mass with each candidate.",
    ],
    [
      "previous",
      "14",
      4,
      "Which particles have the smallest effect from both molecular size and attractions under these conditions?",
    ],
    [
      "previous",
      "15",
      4,
      "At equal mass, the lighter gas supplies more particles. Then compare molecular speeds at a common temperature.",
    ],
    ["national", "15", 5, "Compare the hypothetical all-gas pressure to the vapor pressure."],
  ],
  "phase-diagrams": [
    ["local", "16", 4, "Compare the forces that hold molecules in the liquid."],
    [
      "local",
      "17",
      4,
      "Locate the gas region at low pressure and the liquid region beyond melting. The remaining boundary separates two solids.",
    ],
    [
      "previous",
      "10",
      3,
      "Separate nonpolar iodine molecules from species formed in the presence of iodide. Which solvent best preserves molecular iodine?",
    ],
    [
      "previous",
      "16",
      4,
      "Compare temperature and pressure separately with the critical coordinates. Decide which side of the vaporization curve the point occupies.",
    ],
    [
      "previous",
      "17",
      4,
      "A polar bond can give a molecule a permanent dipole. Check which atom is directly bonded to each H before invoking hydrogen bonding.",
    ],
    [
      "national",
      "10",
      4,
      "Identify which liquid could accept a hydrogen bond from water while mixing its small nonpolar groups into the solution.",
    ],
    [
      "national",
      "13",
      4,
      "Count how many hydrogen bonds each molecule can donate and accept. Compare the networks possible in the two liquids.",
    ],
    ["national", "16", 5, "Sketch the triple point and locate the proposed pressure."],
    [
      "national",
      "17",
      5,
      "For molecules of similar mass, compare surface contact in branched and unbranched structures. Then check for differences in intermolecular forces.",
    ],
  ],
  "enthalpy-hess": [
    ["local", "19", 4, "Orient the equations so the intermediates cancel."],
    ["local", "21", 4, "Distinguish heating liquid water from changing its phase."],
    [
      "local",
      "22",
      5,
      "Account for incoming work and outgoing heat. What else could supply chemical energy to this system?",
    ],
    [
      "local",
      "23",
      5,
      "A larger energy release means the estimate either overvalued bonds broken or undervalued bonds formed. Look for a repeated product bond.",
    ],
    [
      "previous",
      "20",
      4,
      "Multiply each formation enthalpy by its coefficient. The standard element has zero formation enthalpy.",
    ],
    [
      "national",
      "20",
      5,
      "Find the smaller reactant amount before dividing the heat released by the reacting amount. Include the mass of both solutions in the heat calculation.",
    ],
  ],
  "redox-balancing": [
    [
      "local",
      "37",
      6,
      "Assign each cyanide ligand charge −1. The oxidizing agent contains the atom whose oxidation number falls.",
    ],
    ["local", "38", 6, "Assign an oxidation state to each chemically distinct nitrogen."],
    [
      "local",
      "39",
      6,
      "Match the electrons accepted by one permanganate ion to the electrons donated by each Fe²⁺. Convert that iron amount to a mass fraction.",
    ],
    [
      "local",
      "41",
      6,
      "Follow the oxidation number of phosphorus in both directions. Match total electrons gained to total electrons lost.",
    ],
    [
      "previous",
      "37",
      6,
      "Waters of hydration contribute no net charge. Account for aluminum and all sulfate ions before assigning iron.",
    ],
    ["national", "37", 7, "Balance both half-reactions and recheck the charge in base."],
  ],
  "qualitative-cations": [
    ["local", "7", 3, "Intersect the sets of ions consistent with each observation."],
    ["local", "11", 4, "Recall the characteristic emission of an alkali metal."],
    ["previous", "7", 3, "Look for an anion that binds calcium in a sparingly soluble solid."],
    [
      "previous",
      "8",
      3,
      "Both halides can form solids with silver. Now use the color of each precipitate to distinguish them.",
    ],
    [
      "national",
      "7",
      3,
      "Treat the two observations as separate tests. What result would you expect from enough oxygen or carbon dioxide to give a positive test?",
    ],
    [
      "national",
      "9",
      4,
      "Compare the characteristic colors of the condensed substances. The oxygen allotrope with three atoms is much more intensely colored than ordinary oxygen.",
    ],
  ],
  "functional-groups": [
    ["local", "57", 8, "Check connectivity first. Then compare the spatial arrangement."],
    ["national", "60", 9, "Which side chains interact least strongly with water?"],
  ],
  "gibbs-spontaneity": [
    [
      "local",
      "20",
      4,
      "Use ΔG = ΔG° + RT ln Q. To reverse the sign, the logarithmic correction must exceed the magnitude of ΔG°.",
    ],
    ["local", "24", 5, "Identify the change that opens up many more positions for the particles."],
    [
      "previous",
      "21",
      4,
      "For each reaction, compare K with one. Then use the sign of the natural logarithm in the standard free energy relation.",
    ],
    [
      "previous",
      "23",
      4,
      "Write the dissolution equation. Compute ΔG° for that reaction from formation values before converting it to Ksp.",
    ],
    [
      "previous",
      "24",
      4,
      "Separate the actual free energy change at equilibrium from its standard-state value. The entropy of the reacting system alone need not vanish.",
    ],
    [
      "national",
      "19",
      5,
      "A lower standard free energy favors a species without demanding complete conversion. Compare the energy levels of both possible products.",
    ],
    ["national", "21", 5, "Use formation data to isolate a missing absolute entropy."],
    [
      "national",
      "23",
      6,
      "All candidates are gases. Compare accessible translational states and whether each molecule has rotational and vibrational motion.",
    ],
  ],
  "rate-laws": [
    ["local", "26", 5, "Pick two trials in which a single concentration changes."],
    [
      "local",
      "27",
      5,
      "Write the two-temperature Arrhenius relation for each reaction, then subtract. Their rate constants cancel at the starting temperature.",
    ],
    [
      "local",
      "28",
      5,
      "One reactant is in such large excess that its concentration barely changes. Which constant does the slope of the log plot represent?",
    ],
    [
      "local",
      "29",
      5,
      "Count intact AB units in each snapshot. Use changes in the reciprocal count to compare time intervals.",
    ],
    [
      "previous",
      "26",
      5,
      "With equal starting concentrations and equal consumption coefficients the concentrations track one another. Which integrated law follows?",
    ],
    [
      "previous",
      "28",
      5,
      "Estimate the slope using two distant points. Read the scale of the reciprocal temperature axis before multiplying by −R.",
    ],
    [
      "national",
      "25",
      6,
      "Use the dependence of half-life on starting concentration to identify order.",
    ],
    [
      "national",
      "27",
      6,
      "The initial concentrations match, but only one reagent is consumed overall. Treat the catalyst concentration as constant during the run.",
    ],
    [
      "national",
      "28",
      6,
      "Compare the coefficient of 1/T in the exponent with −Ea/R. Convert from joules to kilojoules at the end.",
    ],
    ["written", "4a", 9, "Recover the amount of reactant left from the product measured."],
  ],
  "dynamic-equilibrium": [
    ["previous", "31", 5, "Decide which quantities must match in the two directions."],
    ["previous", "32", 5, "Check phases and stoichiometric powers in the expression."],
  ],
  "kc-and-kp": [
    [
      "national",
      "33",
      7,
      "Find the single gas that sets the equilibrium pressure. Check whether enough solid remains.",
    ],
  ],
  "reaction-quotient": [
    [
      "local",
      "31",
      6,
      "Recompute the reacting gases’ partial pressures immediately after the change.",
    ],
    [
      "previous",
      "35",
      6,
      "Distinguish the instantaneous change in Q from the final amount of product.",
    ],
  ],
  "manipulating-k": [
    [
      "national",
      "35",
      7,
      "Reverse one dissolution equation to write the exchange of two silver salts.",
    ],
  ],
  "ice-tables": [
    [
      "national",
      "32",
      6,
      "Let the starting amount be one mole and write one table for each volume.",
    ],
  ],
  "approximation-checks": [
    ["local", "32", 6, "Solve backward from the pH, then check what fraction dissociated."],
  ],
  "le-chatelier": [
    ["local", "33", 6, "Separate a change in composition from a change in the constant."],
    ["previous", "35", 6, "Track both amount and partial pressure as a container expands."],
  ],
  "weak-acids": [
    ["local", "32", 6, "Use charge balance to get the conjugate base concentration."],
    ["previous", "33", 5, "Locate the pH between consecutive dissociation steps."],
    [
      "previous",
      "52",
      7,
      "Compare the stability and basicity of the conjugate bases. In particular, contrast ammonia with the much weaker base phosphine.",
    ],
  ],
  buffers: [
    ["previous", "34", 6, "Let the strong acid react first, then calculate the ratio."],
    ["national", "31", 6, "Convert the required moles of base into grams of the hydrate."],
  ],
  "acid-base-titrations": [
    [
      "local",
      "3",
      3,
      "Use equivalence to count spectator ions, then account for the final volume.",
    ],
    ["local", "35", 6, "Count equivalents to identify the two phosphate species left."],
    ["national", "34", 7, "Read two neutralization steps from one curve."],
  ],
  "solubility-ksp": [
    [
      "local",
      "34",
      6,
      "Translate the recovery percentage into the free ion concentration left behind.",
    ],
    [
      "local",
      "36",
      6,
      "Add dissolution and complex formation. Determine the free hydroxide needed, then include the hydroxide consumed by the net reaction.",
    ],
    [
      "previous",
      "36",
      6,
      "Calculate the calcium concentration at saturation for each possible salt. The formula coefficients affect each threshold differently.",
    ],
    ["national", "35", 7, "Ask which solids can coexist after precipitation."],
    [
      "national",
      "36",
      7,
      "Write two saturation thresholds in terms of free sulfide. Convert each to a pH using both dissociations of the dissolved acid.",
    ],
  ],
  nernst: [
    [
      "local",
      "40",
      6,
      "A sacrificial metal protects iron by serving as the anode. Decide which metal has to supply electrons.",
    ],
    [
      "previous",
      "39",
      6,
      "Write Q for the net reaction with dissolved ions only. At fixed temperature, which changes make Q larger?",
    ],
    [
      "previous",
      "41",
      6,
      "Write the two couples as reductions, then subtract the anode potential. Scaling a half-reaction leaves its voltage unchanged.",
    ],
    [
      "previous",
      "42",
      6,
      "In a reduction that consumes m protons and n electrons, the pH slope has magnitude 0.05916(m/n) volts at 25 °C.",
    ],
    [
      "national",
      "38",
      7,
      "Weight each potential by the number of electrons to form additive free energy changes. Subtract the appropriate half-reaction and divide by the resulting electron count.",
    ],
    [
      "national",
      "39",
      7,
      "Write the quotient for the spontaneously operating cell and perturb one term.",
    ],
    ["national", "40", 7, "Combine two half-reactions to obtain a dissolution equilibrium."],
    [
      "national",
      "42",
      8,
      "Use the oxidation states on either side of the unknown region. A horizontal boundary corresponds to an electron transfer without a net proton term.",
    ],
  ],
  "org-mechanisms": [
    [
      "previous",
      "58",
      7,
      "Protonation improves the leaving group. Consider the stability of the carbocation and crowding at the carbon bearing the leaving group.",
    ],
    ["national", "57", 9, "Identify a pathway that passes through a carbocation."],
    ["national", "58", 9, "Compare crowding at the carbon that the nucleophile must reach."],
    ["written", "8", 17, "Draw the possible intermediates before counting stereoisomers."],
  ],
  "colligative-properties": [
    [
      "local",
      "6",
      3,
      "Equal masses contain different numbers of formula units. Compare the ion count per gram.",
    ],
    [
      "previous",
      "6",
      3,
      "Use the same mass of solvent for every option. Account for dissociation.",
    ],
    [
      "national",
      "6",
      3,
      "Track the solute on each side of the membrane separately as the solvent moves.",
    ],
    [
      "national",
      "14",
      4,
      "Identify supercooling before crystallization. Estimate the start of freezing by extending the appropriate cooling lines to their intersection.",
    ],
  ],
  "light-and-spectra": [
    [
      "local",
      "12",
      4,
      "Which pair of ions has the least useful absorption in the accessible range?",
    ],
    [
      "previous",
      "45",
      6,
      "Use the photon energy relation and the wave equation. Compare the dependence on frequency at fixed light speed.",
    ],
    [
      "previous",
      "46",
      6,
      "Relate the measured electron kinetic energy to the energy needed to remove it.",
    ],
    ["national", "44", 8, "All Balmer transitions end at the same level. Compare the energy gaps."],
  ],
  "nuclear-decay": [
    [
      "local",
      "48",
      7,
      "Place the emitted electron on the product side before balancing atomic numbers.",
    ],
    ["previous", "27", 5, "Use the ratio of activities to eliminate the initial number of nuclei."],
    [
      "previous",
      "48",
      7,
      "Apply each decay in order. Track mass number and atomic number in separate columns.",
    ],
    [
      "national",
      "48",
      8,
      "Compare the neutron-to-proton ratio with stable nuclei of nearby elements. Which offered process moves the nucleus toward that band without changing mass number?",
    ],
  ],
  "molecular-orbitals": [
    [
      "local",
      "49",
      7,
      "Compare the bond orders in NO and its cation. For nitrate, average the three equivalent bonds over resonance structures.",
    ],
    [
      "local",
      "50",
      7,
      "Relate orbital overlap to the plane containing the bond axis. Compare the strength of head-on and side-on overlap.",
    ],
    [
      "local",
      "51",
      7,
      "Identify the orbital that accepts an extra electron relative to neutral O₂.",
    ],
    [
      "previous",
      "50",
      7,
      "Compare the effective N–O bond orders. Look for the bond with the most multiple-bond character.",
    ],
    [
      "national",
      "51",
      8,
      "Count valence electrons after accounting for charge. Compare to a familiar diatomic.",
    ],
  ],
  "coordination-chemistry": [
    [
      "local",
      "47",
      7,
      "Find the metal oxidation state and d count. Water is a weak-field ligand here, so fill the split orbitals for high spin.",
    ],
    [
      "local",
      "54",
      7,
      "The two donors of a short bidentate ligand must occupy adjacent sites. Try rotating the remaining drawing.",
    ],
    ["previous", "54", 7, "Find each metal’s d count before choosing the geometry and spin state."],
    [
      "national",
      "54",
      9,
      "Count donor atoms directly bonded to the central atom and distinguish shape from electron geometry.",
    ],
  ],
  "unit-cells": [
    [
      "local",
      "18",
      4,
      "The boundary of the cell cuts through some of the atoms. Count how many cubes share each one.",
    ],
    [
      "previous",
      "18",
      4,
      "In a close-packed solid, count the neighbors in the same layer and in the two adjacent layers.",
    ],
    ["national", "18", 5, "In a face-centered cubic metal the atoms touch on a face diagonal."],
  ],
  "rates-and-energy": [
    ["local", "25", 5, "Use the balanced coefficients to relate consumption and formation rates."],
    ["previous", "25", 5, "Read the coefficient of each species before comparing rates."],
    [
      "national",
      "30",
      6,
      "Match the number of transition states and the relative barrier heights to the mechanism.",
    ],
  ],
  "ph-neutralization": [
    [
      "local",
      "3",
      3,
      "Count the chloride ions from the acid first. Which two volumes contribute to the final concentration?",
    ],
    [
      "national",
      "3",
      3,
      "Use the amount of base delivered to count the acidic protons that reacted.",
    ],
    [
      "national",
      "26",
      6,
      "Convert the pH difference into a concentration factor before using the first-order dependence on hydrogen ion.",
    ],
  ],
  electrolysis: [
    [
      "local",
      "42",
      7,
      "Allocate electrons to the ion reduced first. Count what remains for the other ion.",
    ],
    [
      "previous",
      "38",
      6,
      "Find the oxidation half-reaction, even though the cell is driven by a power supply.",
    ],
    [
      "previous",
      "40",
      6,
      "Compare the supplied charge with the charge needed to deposit all of the more readily reduced ion.",
    ],
    [
      "national",
      "41",
      8,
      "Use four moles of electrons per mole of oxygen. Match the deposited mass per mole of electrons to a possible metal ion.",
    ],
  ],
  stereochemistry: [
    [
      "local",
      "57",
      8,
      "Check connectivity first. Then compare the configuration at each stereocenter.",
    ],
    [
      "previous",
      "55",
      7,
      "Redraw both structures with the same backbone orientation before comparing them.",
    ],
    [
      "national",
      "55",
      9,
      "List relative orientations first and check for equivalent drawings under a rotation.",
    ],
  ],
  biomolecules: [
    ["local", "60", 8, "Use the type of bond change to identify the function of the enzyme class."],
    [
      "previous",
      "60",
      7,
      "Separate a nucleotide into three components and inspect their functional groups.",
    ],
    [
      "national",
      "60",
      9,
      "Compare the polarity of each side chain with the environment described.",
    ],
  ],
  "phase-energy": [
    [
      "local",
      "15",
      4,
      "Think separately about the direction of heat flow during fusion and the sign of ΔG during a spontaneous change.",
    ],
    [
      "previous",
      "19",
      4,
      "At the melting point the two phases have equal Gibbs energy. Put the enthalpy and entropy in consistent units before dividing.",
    ],
    [
      "previous",
      "22",
      4,
      "First compute the heat exchanged in bringing both samples to the melting point. Is the balance sufficient to melt all remaining solid?",
    ],
    [
      "national",
      "22",
      5,
      "At constant heating power, a large heat capacity gives a small temperature rise per unit time. Trace the slope as the heat capacity changes.",
    ],
    [
      "national",
      "24",
      6,
      "Use the entropy definition for a reversible path. A system can do work even when no heat crosses its boundary.",
    ],
  ],
  "reaction-mechanisms": [
    [
      "local",
      "30",
      6,
      "Try each candidate slow step. If the first step equilibrates quickly, replace the product of the two intermediate concentrations before comparing orders.",
    ],
    [
      "previous",
      "29",
      5,
      "If the intermediate returns to reactant much more often than it proceeds to product, which two elementary rates nearly balance?",
    ],
    [
      "previous",
      "30",
      5,
      "As a catalytic product accumulates, the reaction can speed up at first. Then reactant depletion takes over. Look for both changes of slope.",
    ],
    [
      "national",
      "29",
      6,
      "Use the fast step to express the protonated intermediate in terms of starting species, then insert it into the slow-step rate.",
    ],
  ],
  "organic-reactions": [
    [
      "local",
      "55",
      7,
      "For the two phenolic sites, draw the resonance contributors of each conjugate base. Which one can spread the negative charge as far as the aldehyde oxygen?",
    ],
    [
      "local",
      "58",
      8,
      "Keep a list of the groups on the carbonyl carbon before and after carbon–carbon bond formation. Classify the alcohol after protonation.",
    ],
    [
      "local",
      "59",
      8,
      "Compare which substituent can donate electron density by resonance into the ring and stabilize the cationic intermediate.",
    ],
    [
      "previous",
      "59",
      7,
      "Compare the groups attached to the carbonyl carbon. Can the tetrahedral intermediate expel a plausible leaving group?",
    ],
    [
      "national",
      "56",
      9,
      "Look for the nitrogen whose lone pair completes an aromatic set of six π electrons. What would happen to that stabilization upon protonation?",
    ],
  ],
  conformations: [
    [
      "local",
      "56",
      8,
      "Count carbon atoms forced into a plane by multiple bonds. Test whether a saturated ring can lower strain by puckering.",
    ],
    [
      "previous",
      "56",
      7,
      "Mark each carbon in an aromatic ring or a multiple bond. Count distinct carbon atoms, not the number of lines.",
    ],
    [
      "previous",
      "57",
      7,
      "Draw a chair and look down a C–C bond. Check the bond angles and whether the neighboring bonds are staggered.",
    ],
    [
      "national",
      "52",
      9,
      "Each bonded atom pair contributes one σ bond. Each extra line in a double bond adds one π bond.",
    ],
    [
      "national",
      "59",
      9,
      "Label the OH groups up or down before drawing a chair. Count equatorial positions, flip the chair, and compare the counts.",
    ],
  ],
  "raoults-law": [
    [
      "previous",
      "6",
      3,
      "A lower vapor pressure means a higher boiling point. Compare how many particles each gram supplies.",
    ],
  ],
  effusion: [
    ["local", "14", 4, "All four gases share one temperature, so only molar mass is left to compare."],
    [
      "previous",
      "15",
      4,
      "Turn equal masses into moles first. Then ask how typical speed depends on molar mass.",
    ],
  ],
  "vapor-pressure": [
    ["local", "16", 4, "Rank the liquids by how strongly their molecules hold each other."],
  ],
};

export function questionAnchor(id: Paper, number: string | number) {
  return "paper-" + id + "-" + number;
}

// A few questions illustrate two lessons. Send a returning student to the
// more specific explanation while keeping both assignments in the reader.
const preferred: Record<string, string> = {
  "paper-local-3": "ph-neutralization",
  "paper-local-14": "effusion",
  "paper-local-32": "weak-acids",
  "paper-local-57": "stereochemistry",
  "paper-previous-35": "le-chatelier",
  "paper-national-35": "solubility-ksp",
  "paper-national-60": "biomolecules",
};
const references = new Map<string, string>();
for (const [slug, questions] of Object.entries(examPractice)) {
  for (const [id, q] of questions) {
    const key = questionAnchor(id, q);
    if (!references.has(key) || preferred[key] === slug) references.set(key, slug);
  }
}

export function lessonForQuestion(id: Paper, number: number) {
  return references.get(questionAnchor(id, number));
}
