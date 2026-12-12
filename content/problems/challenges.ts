import type { Problem } from "@/lib/types";

export const challengeProblems: Problem[] = [
  {
    id: "mix-01",
    topic: "stoichiometry",
    topics: ["stoichiometry", "mole-map", "ideal-gas", "mixtures"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "A 3.580 g mixture contains only Na₂CO₃ and NaHCO₃. In excess acid it gives 0.98472 L of dry CO₂ at 1.000 atm and 300.0 K. What mass percent of the sample was Na₂CO₃?\n\nUse molar masses of 106.0 and 84.00 g/mol, respectively, and R = 0.08206 L·atm/(mol·K).",
    answer: 29.61,
    tolerance: 0.12,
    answerUnit: "%",
    requireUnit: false,
    hints: [
      "Count carbon atoms in each formula. How many moles of gas can one mole of each salt produce?",
      "Let x and y be the amounts of the two salts. Use the gas volume to find x + y.",
      "If all the salt were NaHCO₃, what would the sample weigh? Each mole replaced by Na₂CO₃ adds 22.00 g.",
    ],
    solution:
      "Each formula unit gives one molecule of CO₂. The gas amount is 0.98472/(0.08206 × 300.0) = 0.04000 mol, so that is also the total amount of salts.\n\n**Use the mass difference.** Pure bicarbonate at this amount would weigh 0.04000 × 84.00 = 3.360 g. The observed extra 0.220 g represents 0.220/22.00 = 0.01000 mol of carbonate.\n\nThat is 1.060 g of Na₂CO₃. The mass percent is 100 × 1.060/3.580 = **29.61%**.",
    commonWrongApproaches:
      "25% is the mole fraction expressed as a percentage. Convert to mass before dividing.",
  },
  {
    id: "mix-02",
    topic: "atomic",
    topics: ["atomic", "light-and-spectra", "spectroscopy", "photoionization"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "An isolated hydrogen atom at n = 2 absorbs a photon of energy 2.856 eV. It then emits a photon of energy 0.9671 eV. From the resulting level, what is the longest wavelength of a single photon that can ionize this atom? Answer in nm.\n\nUse Eₙ = −13.60/n² eV and hc = 1240 eV·nm.",
    answer: 820.6,
    tolerance: 1.2,
    answerUnit: "nm",
    requireUnit: false,
    hints: [
      "Use zero energy for the separated proton and electron.",
      "Add the absorbed energy to the initial energy. Subtract the emitted energy.",
      "The minimum energy of the ionizing photon is the difference between zero and the final bound level.",
    ],
    solution:
      "At n = 2 the energy is −3.400 eV. After absorption it is −3.400 + 2.856 = −0.544 eV, consistent with n = 5.\n\nAfter emission it is −0.544 − 0.9671 = −1.5111 eV. A quick check gives n = 3. Ionization requires at least 1.5111 eV from this level.\n\n**Use the threshold energy.** The longest wavelength is 1240/1.5111 ≈ **821 nm**. A longer wavelength would carry too little energy.",
    commonWrongApproaches:
      "The energy of either observed photon alone gives a transition between bound states.",
  },
  {
    id: "mix-03",
    topic: "bonding",
    topics: ["bonding", "coordination-chemistry", "crystal-field", "quantum-numbers"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "The salt K₃[FeL₆] contains six identical singly negative ligands L⁻ per octahedral complex. Use Δₒ = 220 kJ/mol and a cost of 175 kJ/mol for each doubly occupied d orbital. Estimate E(low spin) − E(high spin) in kJ/mol, including the sign.\n\nFe is in group 8. Each lower orbital contributes −0.4Δₒ per electron, each upper orbital +0.6Δₒ.",
    answer: -90,
    tolerance: 0.5,
    answerUnit: "kJ/mol",
    requireUnit: false,
    hints: [
      "Balance the complex charge first. How many d electrons belong to the metal?",
      "Fill three lower orbitals and two upper orbitals for each spin option.",
      "Count electron pairs in individual orbitals. A lower-set occupancy of five has two pairs.",
    ],
    solution:
      "The complex has charge −3, so Fe has oxidation number +3 and a d⁵ configuration.\n\n**High spin.** Three electrons occupy the lower set and two the upper. There are no pairs. The energy is (−1.2 + 1.2)Δₒ = 0.\n\n**Low spin.** All five occupy the lower set, with two pairs. The energy is −2Δₒ + 2P = −440 + 350 = −90 kJ/mol.\n\nSubtracting gives **−90 kJ/mol**. The extra stabilization from the lower orbitals outweighs the pairing cost.",
    commonWrongApproaches:
      "Five electrons in three orbitals make two doubly occupied orbitals and one singly occupied orbital.",
  },
  {
    id: "mix-04",
    topic: "states",
    topics: ["states", "unit-cells", "density", "redox-balancing"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "In an iron oxide, O²⁻ ions occupy every site of a face-centered cubic lattice. Each conventional cell has four possible iron sites, some vacant. Only Fe²⁺ and Fe³⁺ are present. The edge is 420.0 pm and density is 6.141 g/cm³.\n\nWhat percent of the **iron ions present** are Fe³⁺? Use Fe = 55.85, O = 16.00 g/mol and Nₐ = 6.022 × 10²³ mol⁻¹.",
    answer: 12.78,
    tolerance: 0.16,
    answerUnit: "%",
    requireUnit: false,
    hints: [
      "The four oxide ions per cell have a known mass. Use the experimental density to infer how much iron is in the cell.",
      "Divide the mass of one mole of cells by four to work per mole of O. Write the formula as FeₓO.",
      "Per O²⁻, x iron ions would supply charge +2x if all were Fe²⁺. How many extra positive charges are needed?",
    ],
    solution:
      "The edge is 4.200 × 10⁻⁸ cm. One mole of cells weighs 6.141 × (4.200 × 10⁻⁸)³ × 6.022 × 10²³ ≈ 274.0 g. Each cell has four O, so FeₓO has formula mass about 68.50 g/mol.\n\n**Find the occupancy.** Keeping unrounded values gives x = (68.4964 − 16.00)/55.85 ≈ 0.9400.\n\n**Balance charge.** For y Fe³⁺ per O, 3y + 2(x − y) = 2. Thus y = 2 − 2x ≈ 0.120. The fraction of the iron present is y/x, or **12.8%**.",
    commonWrongApproaches:
      "Dividing by the number of possible sites counts vacancies in the denominator.",
  },
  {
    id: "mix-05",
    topic: "thermo",
    topics: ["thermo", "gibbs-spontaneity", "enthalpy-hess", "dynamic-equilibrium"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "At constant pressure, 0.0400 mol of reaction warms 150.0 g of solution and its calorimeter by 3.20 K. The solution’s specific heat is 4.00 J/(g·K) and the calorimeter heat capacity is 50.0 J/K. At 298 K the thermodynamic equilibrium constant for the reaction as written is 1.00 × 10⁵.\n\nEstimate ΔS° at 298 K in J/(mol·K). Take the measured molar enthalpy to be ΔH°, neglect heat loss and use R = 8.314 J/(mol·K).",
    answer: -78.78,
    tolerance: 0.35,
    answerUnit: "J/(mol·K)",
    requireUnit: false,
    hints: [
      "What is the total heat capacity of everything warmed by the reaction?",
      "Change sign to get heat of reaction, then divide by the extent in moles.",
      "Use ΔG° = −RT ln K before solving ΔG° = ΔH° − TΔS°.",
    ],
    solution:
      "The solution and vessel absorb (150.0 × 4.00 + 50.0) × 3.20 = 2080 J. The reaction releases that energy, giving ΔH° = −2080/0.0400 = −52,000 J/mol.\n\nFrom the equilibrium measurement, ΔG° = −8.314 × 298 × ln(10⁵) ≈ −28,524 J/mol.\n\nThen ΔS° = (ΔH° − ΔG°)/T ≈ **−78.8 J/(mol·K)**. The negative entropy change offsets part of the favorable enthalpy term.",
    commonWrongApproaches:
      "A large equilibrium constant fixes the sign of ΔG°. It cannot by itself fix the sign of ΔS°.",
  },
  {
    id: "mix-06",
    topic: "kinetics",
    topics: ["kinetics", "rate-laws", "light-and-spectra", "kinetics"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "A converts irreversibly to B with first-order kinetics and 1:1 stoichiometry. Both absorb at the monitoring wavelength. For a sample starting with pure A as the only absorbing solute, absorbance is 1.140 initially, 0.720 at 180 s and 0.300 after complete conversion. Path length and volume are fixed, and absorbances add.\n\nAt what time in seconds from the start will 90.0% of A have reacted?",
    answer: 597.95,
    tolerance: 1,
    answerUnit: "s",
    requireUnit: false,
    hints: [
      "What absorbance would remain if every A were gone?",
      "The fraction of A left is the distance from the final absorbance divided by the initial distance from it.",
      "Once you identify the half-life, solve (1/2)^(t/t½) = 0.100.",
    ],
    solution:
      "Since [B] = [A]₀ − [A], the absorbance is a constant contribution from the final state plus a term proportional to [A]. Subtract the final value at every time.\n\nThe fraction of A left at 180 s is (0.720 − 0.300)/(1.140 − 0.300) = 0.500. So 180 s is one half-life.\n\nAt 90.0% conversion the fraction remaining is 0.100. Thus t = 180 × ln(0.100)/ln(0.500) = **598 s**. The absorbance then is 0.300 + 0.100 × 0.840 = 0.384.",
    commonWrongApproaches:
      "The raw absorbance ratio would work only if the final reading were zero.",
  },
  {
    id: "mix-07",
    topic: "equilibrium",
    topics: ["equilibrium", "kc-and-kp", "ice-tables", "ideal-gas"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "D(g) ⇌ 2 M(g) is initially at equilibrium with P(D) = 0.250 bar and P(M) = 0.500 bar. The volume falls to one quarter of its initial value at constant temperature. What is the new **total equilibrium pressure** in bar? Assume ideal gases, a 1 bar standard state and no other species.",
    answer: 2.59307,
    tolerance: 0.006,
    answerUnit: "bar",
    requireUnit: false,
    hints: [
      "Evaluate K from the initial equilibrium before changing the volume.",
      "Immediately after compression the pressures would be 1.00 and 2.00 bar. Is Q above or below K?",
      "In units of bar, the conserved pressure combination 2P(D) + P(M) now equals 4.00. Use K for a second relation.",
    ],
    solution:
      "Use numerical pressures in bar. Initially K = (0.500)²/0.250 = 1.00. Instant compression multiplies both pressures by four. The resulting Q = 2.00²/1.00 = 4.00 exceeds K, so M combines to make D.\n\n**Conserve monomer units.** Let m be the final numerical pressure of M. Then 2P(D) + m = 4, while equilibrium gives P(D) = m². Combining yields 2m² + m − 4 = 0.\n\nTake the positive root m = (√33 − 1)/4 = 1.186. The dimer pressure is 1.407 bar. Their sum is **2.593 bar**, below the 3.00 bar reached before the shift.",
    commonWrongApproaches:
      "The final gas amount changes. Applying Boyle’s law alone gives the pressure before the reaction responds.",
  },
  {
    id: "mix-08",
    topic: "acids",
    topics: ["acids", "acid-base-titrations", "buffers", "weak-acids"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "A 25.00 mL sample of a weak monoprotic acid HA is titrated with 0.1000 M NaOH. The pH is 4.323 after 10.00 mL and 5.277 after 30.00 mL. Both readings are in the buffer region. Estimate the initial concentration of HA in M using the Henderson–Hasselbalch approximation.",
    answer: 0.16002,
    tolerance: 0.0006,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Let V be the unknown equivalence volume in mL. After b mL of base, what is the amount ratio of A⁻ to HA?",
      "Subtract the two pH equations to eliminate the unknown pKa.",
      "10^(5.277 − 4.323) ≈ 9. Set this equal to [30/(V − 30)] divided by [10/(V − 10)].",
    ],
    solution:
      "At added volume b, the amount ratio is b/(V − b), since both amounts contain the same titrant concentration factor. Subtracting the two pH readings cancels pKa.\n\n**Solve for V.** The ratio of the two ratios is $10^{0.954}$ ≈ 9.00 = 3(V − 10)/(V − 30). This gives V ≈ 40.0 mL, consistent with both points preceding equivalence.\n\nThe original acid amount was 0.1000 × 40.0 = 4.00 mmol. In 25.00 mL, that gives **0.160 M**.",
    commonWrongApproaches:
      "Only the amount ratio cancels the changing total volume. The final concentration asked for uses the original acid volume.",
  },
  {
    id: "mix-09",
    topic: "redox",
    topics: ["redox", "nernst", "solubility-ksp", "concentration cell"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "Two silver electrodes form a concentration cell at 25 °C. The cathode solution has 0.0100 M Ag⁺. At the anode AgCl(s) is present and the free chloride concentration is 0.100 M. The cell reads 0.3990 V. Estimate Ksp of AgCl.\n\nAssume ideal solution behavior, no complex formation or junction potential, and use 0.05916 V for 2.303RT/F.",
    answer: 1.8013e-10,
    tolerance: 2e-12,
    hints: [
      "The Ag⁺/Ag standard potentials cancel. Write each half-cell reduction potential as E° + 0.05916 log[Ag⁺].",
      "Subtract anode from cathode and solve for the ratio of silver ion concentrations.",
      "Multiply the anode silver concentration by the free chloride concentration.",
    ],
    solution:
      "Both half-reactions transfer one electron. Their potential difference is 0.05916 log([Ag⁺]cathode/[Ag⁺]anode).\n\nThe concentration ratio is 10^(0.3990/0.05916) ≈ 5.55 × 10⁶. At the anode [Ag⁺] ≈ 0.0100/(5.55 × 10⁶) = 1.80 × 10⁻⁹ M.\n\nSince solid AgCl is present, Ksp = [Ag⁺][Cl⁻] = **1.80 × 10⁻¹⁰**.",
    commonWrongApproaches:
      "The anode has lower free Ag⁺. Reversing the concentration ratio predicts a physically implausible concentration.",
  },
  {
    id: "mix-10",
    topic: "descriptive",
    topics: ["descriptive", "qualitative-cations", "solubility-ksp", "solutions-conc"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "A 50.0 mL solution contains 0.0200 M A⁺ and 0.0100 M B²⁺. A solution of X⁻ is added until BX₂ just begins to precipitate. At that instant the total volume is 80.0 mL. For AX, Ksp = 2.00 × 10⁻⁸. For BX₂, Ksp = 2.50 × 10⁻¹⁰.\n\nWhat percent of the original A⁺ has precipitated? Ignore activity effects, complexation and solid volume.",
    answer: 99.2,
    tolerance: 0.025,
    answerUnit: "%",
    requireUnit: false,
    hints: [
      "At the onset of BX₂ precipitation, essentially all B²⁺ is still dissolved, but it has been diluted.",
      "Use Ksp(BX₂) to find free [X⁻], then Ksp(AX) to find dissolved [A⁺].",
      "Use the final volume for the amount of dissolved A⁺ and the initial volume for the amount originally present.",
    ],
    solution:
      "At the threshold, [B²⁺] = 0.0100 × 50.0/80.0 = 0.00625 M. Thus [X⁻] = √(2.50 × 10⁻¹⁰/0.00625) = 2.00 × 10⁻⁴ M.\n\nWith AX present, [A⁺] = (2.00 × 10⁻⁸)/(2.00 × 10⁻⁴) = 1.00 × 10⁻⁴ M. That leaves 0.00800 mmol dissolved in 80.0 mL.\n\nThe initial amount was 1.00 mmol. The precipitated fraction is 1 − 0.00800/1.00 = 0.992, or **99.2%**.",
    commonWrongApproaches:
      "Subtracting the two concentrations directly would count the effect of dilution as precipitation.",
  },
  {
    id: "mix-11",
    topic: "organic",
    topics: ["organic", "biomolecules", "stereochemistry", "functional-groups"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "Full hydrolysis of a linear tetrapeptide gives two glycine, one alanine and one serine. A fragment from partial hydrolysis is the ordered dipeptide Gly–Ala. The intact chain does not start with serine. Each chiral residue may independently be D or L. No configuration is specified by the fragment analysis.\n\nHow many distinct full sequences, counting configurations, fit the evidence? Ignore conformations and end-group modifications.",
    answer: 16,
    tolerance: 0,
    hints: [
      "Treat the ordered Gly–Ala pair as a single block. How many other objects remain to place?",
      "Permute the block, a single Gly and Ser. Exclude the arrangements with Ser first.",
      "Only two of the amino acid types here have a stereocenter. Count their configurations for each allowed order.",
    ],
    solution:
      "Let X represent Gly–Ala. The three objects X, Gly and Ser have six permutations. Two start with Ser. The four allowed sequences are Gly–Ala–Gly–Ser, Gly–Ala–Ser–Gly, Gly–Gly–Ala–Ser and Gly–Ser–Gly–Ala.\n\nAlanine and serine each have one stereocenter. Glycine has two H atoms on its α carbon, so it contributes no additional choice. Each order permits 2 × 2 = 4 configurations.\n\nThe total is 4 × 4 = **16**. Reversing the chain changes which residue is at the N-terminus.",
    commonWrongApproaches:
      "Do not multiply by two for choosing which glycine belongs to the block. The glycine residues are indistinguishable.",
  },
  {
    id: "mix-12",
    topic: "atomic",
    topics: ["atomic", "nuclear-decay", "rate-laws", "half-life"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "A detector sees two independently decaying isotopes. Their half-lives are 2.00 h and 6.00 h. The combined measured count rates are 1060 counts/min initially and 410 counts/min after 6.00 h. Both include a constant background of 60 counts/min. Daughters give no signal.\n\nWhat will the detector read, including background, after a total of 12.00 h? Give the expected count rate in counts/min.",
    answer: 216.25,
    tolerance: 0.5,
    answerUnit: "counts/min",
    requireUnit: false,
    hints: [
      "Subtract the constant background from both measurements.",
      "Call the initial contributions a and b. Over six hours their fractions remaining are 1/8 and 1/2.",
      "After 12 h the factors relative to the original signals are 1/64 and 1/4. Restore the background only at the end.",
    ],
    solution:
      "The net rates are 1000 and 350 counts/min. So a + b = 1000 and a/8 + b/2 = 350. Multiplying the second equation by eight and subtracting the first gives 3b = 1800. Thus b = 600 and a = 400 counts/min.\n\nAfter 12 h the short-lived isotope contributes 400/64 = 6.25 counts/min, and the long-lived one contributes 600/4 = 150 counts/min.\n\nThe instrument includes the background, so its expected reading is 6.25 + 150 + 60 = **216.25 counts/min**.",
    commonWrongApproaches:
      "One half-life cannot describe this mixture. The proportion of the slower component increases with time.",
  },
  {
    id: "mix-13",
    topic: "descriptive",
    topics: ["descriptive", "lab-safety-error", "ph-neutralization", "mole-map"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "Identical portions of acid are used for a blank and for a 0.5000 g sample containing CaCO₃ plus inert material. After reaction and removal of dissolved CO₂, each solution is diluted to 100.0 mL. Neutralizing 25.00 mL aliquots takes 30.00 mL of 0.1000 M NaOH for the blank and 8.40 mL for the sample. Assume negligible loss of acid and no other acid-consuming process.\n\nFind the mass percent of CaCO₃. Its molar mass is 100.09 g/mol.",
    answer: 86.48,
    tolerance: 0.08,
    answerUnit: "%",
    requireUnit: false,
    hints: [
      "Which titration measures the acid that was originally available?",
      "The difference in titrant amounts gives the acid consumed by the sample, for only one quarter of the solution.",
      "Use two moles of H⁺ per mole of carbonate.",
    ],
    solution:
      "The blank needs more base because none of its acid was consumed. Per aliquot, the difference is (30.00 − 8.40) × 0.1000 = 2.160 mmol of acid equivalents.\n\nThe full sample used 4 × 2.160 = 8.640 mmol H⁺. Since one carbonate consumes two protons, it contained 4.320 mmol CaCO₃.\n\nThe mass was 0.004320 × 100.09 = 0.43239 g. Divide by 0.5000 g and multiply by 100 to obtain **86.48%**.",
    commonWrongApproaches:
      "The 8.40 mL reading measures leftover acid. It does not directly measure carbonate.",
  },
  {
    id: "mix-14",
    topic: "acids",
    topics: ["acids", "solubility-ksp", "buffers", "weak-acids"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "MX₂(s) dissolves to give M²⁺ and X⁻. The anion can be protonated to HX, with pKa = 4.00. A large-capacity buffer holds pH at 3.00. Ksp(MX₂) = 1.00 × 10⁻⁹. No M or X is initially present, and no other complexes form.\n\nWhat is the molar solubility of the salt in M? Treat concentrations as ideal.",
    answer: 0.00311584,
    tolerance: 0.000015,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Write a balance for the total amount of X in both protonation states after s mol/L of salt dissolves.",
      "At pH 3.00 the ratio [X⁻]/[HX] is 0.100. What fraction is free X⁻?",
      "Insert [M²⁺] = s and [X⁻] = 2s/11 into the solubility product.",
    ],
    solution:
      "The buffer fixes [X⁻]/[HX] = 10^(3.00 − 4.00) = 0.100. For each free X⁻ there are ten HX molecules, so the free fraction is 1/11.\n\nDissolving s mol/L gives [M²⁺] = s and total dissolved X of 2s. Only the free concentration 2s/11 enters Ksp.\n\nSolve 1.00 × 10⁻⁹ = s(2s/11)² to get s = (121 × 10⁻⁹/4)^(1/3) = **3.12 × 10⁻³ M**. Protonation allows more solid to dissolve.",
    commonWrongApproaches:
      "Using 2s directly for free X⁻ ignores most of the dissolved anion, which is present as HX.",
  },
  {
    id: "mix-15",
    topic: "organic",
    topics: ["organic", "org-mechanisms", "stereochemistry", "rate-laws"],
    difficulty: 5,
    examFocus: "national",
    type: "numeric",
    question:
      "A pure R substrate forms only a substitution product. One route gives complete inversion to S with rate k₂[substrate][Nu]. A second route gives equal R and S with rate k₁[substrate]. Priorities are unchanged. At constant [Nu] = 0.100 M, 80.0% of the product is S.\n\nAt constant [Nu] = 0.300 M, what percent of the product will be S? Rate constants and all other conditions are unchanged.",
    answer: 90.91,
    tolerance: 0.08,
    answerUnit: "%",
    requireUnit: false,
    hints: [
      "Only the second route produces any R. What fraction of all product must this route account for initially?",
      "Find the original rate ratio of the inversion route to the racemic route. Tripling [Nu] triples this ratio.",
      "If the new ratio is r, the S fraction is (r + 0.5)/(r + 1).",
    ],
    solution:
      "The initial R fraction is 0.200. Half of the racemic route gives R, so that route accounts for 0.400 of all product. The inversion route accounts for 0.600. Their initial rate ratio is 0.600/0.400 = 1.50.\n\nBoth rates contain the same substrate factor, so at fixed [Nu] this ratio holds throughout conversion. Tripling [Nu] changes the ratio to 4.50.\n\nOut of 5.50 parts of product, 4.50 + 0.50 = 5.00 parts are S. That gives **90.91% S**.",
    commonWrongApproaches:
      "The initial 80% S includes S from both routes. Only the R product uniquely identifies a route.",
  },
];
