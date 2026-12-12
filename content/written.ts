import type { WrittenSlug } from "./written-index";

export type WrittenPart = {
  prompt: string;
  solution: string;
  criteria: [string, string];
  lesson: string;
};

export type WrittenSet = {
  intro: string;
  headers?: string[];
  rows?: string[][];
  parts: WrittenPart[];
};

export const writtenSets: Record<WrittenSlug, WrittenSet> = {
  "two-endpoints": {
    intro:
      "A 0.2880 g sample of a pure diprotic acid H₂A is dissolved in water and titrated with 0.1000 M NaOH at 25 °C. The derivative of the titration curve has two well-separated peaks. The table also shows two pH readings taken between the peaks or before the first. Treat the solution as ideal.",
    headers: ["Added NaOH", "Observation"],
    rows: [
      ["10.00 mL", "pH 3.10"],
      ["20.00 mL", "First equivalence point"],
      ["30.00 mL", "pH 6.85"],
      ["40.00 mL", "Second equivalence point"],
    ],
    parts: [
      {
        prompt:
          "Find the molar mass of H₂A. Show why the result is consistent with both equivalence volumes.",
        solution:
          "At the first peak, 0.1000 mol/L × 0.02000 L = 0.002000 mol of OH⁻ have removed one proton per acid molecule. At the second peak, 0.004000 mol of OH⁻ have removed two per molecule. Both measurements give 0.002000 mol H₂A.\n\nThe molar mass is 0.2880 g / 0.002000 mol = **144.0 g/mol**.",
        criteria: [
          "Uses a 1:1 ratio at the first equivalence and 2:1 at the second.",
          "Calculates a consistent molar mass with units.",
        ],
        lesson: "mole-map",
      },
      {
        prompt:
          "Estimate both pKa values. For each estimate, name the two species whose concentrations are approximately equal.",
        solution:
          "At 10.00 mL, half of H₂A has been converted to HA⁻. Their ratio is one, so **pKa₁ ≈ 3.10**. At 30.00 mL, half of the HA⁻ at the first peak has been converted to A²⁻. The HA⁻ and A²⁻ concentrations are now approximately equal, so **pKa₂ ≈ 6.85**.\n\nEach midpoint belongs to its own neutralization interval.",
        criteria: [
          "Identifies the H₂A/HA⁻ pair and the first midpoint.",
          "Identifies the HA⁻/A²⁻ pair and the second midpoint.",
        ],
        lesson: "buffers",
      },
      {
        prompt:
          "Predict the pH at the first equivalence. Explain why the main solute can act as both an acid and a base. For this estimate you may assume [H₂A] ≈ [A²⁻].",
        solution:
          "The main species is HA⁻. It can accept H⁺ to become H₂A or lose H⁺ to form A²⁻. Multiply the two acid equilibrium expressions to eliminate [HA⁻].\n\n$$K_{a1}K_{a2}=[H^+]^2\\frac{[A^{2-}]}{[H_2A]}$$\n\nWith the stated approximation, pH ≈ (pKa₁ + pKa₂)/2 = (3.10 + 6.85)/2 = **4.98**. Neutralizing one proton does not guarantee pH 7.",
        criteria: [
          "Names HA⁻ and shows both proton-transfer directions.",
          "Uses the paired equilibria to obtain pH close to 4.98.",
        ],
        lesson: "weak-acids",
      },
      {
        prompt:
          "At 36.00 mL of added base, estimate the pH. Explain which pKa you used and give a check on the direction of the change.",
        solution:
          "After the first equivalence, 16.00 mL more NaOH provides 1.600 mmol OH⁻. It converts that much of the 2.000 mmol HA⁻ to A²⁻, leaving 0.400 mmol HA⁻. Both species occupy the same volume.\n\nThis is the second buffer region. The pH is 6.85 + log₁₀(1.600/0.400) = **7.45**. It must exceed 6.85 because A²⁻ now exceeds HA⁻.",
        criteria: [
          "Finds both amounts after the second stage begins.",
          "Uses pKa₂ and the base-to-acid ratio, then checks that pH exceeds pKa₂.",
        ],
        lesson: "acid-base-titrations",
      },
    ],
  },
  "fading-dye": {
    intro:
      "A dye D reacts with a large excess of reagent B to form one molecule of colored product per dye molecule. Both absorb light at the chosen wavelength. The path length and initial dye concentration are the same in both runs. Treat [B] as constant within a run. Absorbances add, and B contributes no absorbance.",
    headers: ["Time", "Run 1 · 0.100 M B", "Run 2 · 0.200 M B"],
    rows: [
      ["0 s", "0.900", "0.900"],
      ["40 s", "0.500", "0.300"],
      ["80 s", "0.300", "0.150"],
      ["Complete reaction", "0.100", "0.100"],
    ],
    parts: [
      {
        prompt:
          "Express the fraction of dye remaining in terms of the absorbances A(t), A(0) and A(∞). Calculate the fractions in run 1 at 40 and 80 seconds.",
        solution:
          "For a fraction f of dye left, the rest of the initial dye is now product. The absorbance is fA(0) + (1 − f)A(∞). Rearranging gives **f = [A(t) − A(∞)]/[A(0) − A(∞)]**.\n\nIn run 1 the denominator is 0.800. The two numerators are 0.400 and 0.200. The fractions are **0.500 and 0.250**.",
        criteria: [
          "Accounts for absorbance of both dye and product.",
          "Calculates both corrected fractions.",
        ],
        lesson: "light-and-spectra",
      },
      {
        prompt:
          "Assume a rate law k[D]ᵐ[B]ⁿ. Identify the order in D and calculate the observed rate constant for each run with B held fixed.",
        solution:
          "Run 1 loses half its remaining dye in each 40 s interval. Run 2 retains 0.250 at 40 s and 0.0625 at 80 s. Its amount falls by the same factor of four each interval. A constant **fractional** decrease fits first order in D.\n\nUsing kobs = −ln(f)/t gives ln(2)/40 = **0.0173 s⁻¹** in run 1 and ln(4)/40 = **0.0347 s⁻¹** in run 2.",
        criteria: [
          "Uses equal-time fractional changes to justify first order in D.",
          "Obtains both apparent constants with reciprocal time units.",
        ],
        lesson: "rate-laws",
      },
      {
        prompt:
          "Infer the order in B and calculate k with its units. Predict the time to consume 75.0% of the dye at 0.150 M B.",
        solution:
          "Doubling [B] doubles kobs. In kobs = k[B]ⁿ this requires n = 1. Then k = 0.01733/0.100 = **0.173 M⁻¹ s⁻¹**.\n\nAt 0.150 M B, kobs = 0.02599 s⁻¹. The remaining fraction is 0.250. Solving −ln(0.250)/0.02599 gives **53.3 s**. This lies between the two measured times to reach the same conversion.",
        criteria: [
          "Uses the run-to-run ratio and reports a second-order rate constant.",
          "Uses 25% remaining and the new observed constant to predict the time.",
        ],
        lesson: "rate-laws",
      },
      {
        prompt:
          "One student proposes a single elementary collision between D and B. Another proposes rapid equilibrium D + B ⇌ I followed by slow I → product. Can these measurements rule either mechanism out? Assume the intermediate is dilute and contributes negligible absorbance.",
        solution:
          "An elementary D + B collision gives rate k[D][B]. For the second proposal the fast equilibrium gives [I] = K[D][B]. Its slow step then gives rate kslow K[D][B].\n\nBoth have the same dependence on the measured concentrations. The data alone **cannot distinguish them**. A separate observation of I would provide additional evidence.",
        criteria: [
          "Derives the predicted dependence for both proposals.",
          "Explains why agreement with a rate law is insufficient to prove an elementary mechanism.",
        ],
        lesson: "rates-and-energy",
      },
    ],
  },
  "silver-complex": {
    intro:
      "Two silver electrodes form a concentration cell at 25 °C. The right solution has 0.01000 M free Ag⁺. The left solution contains 0.01000 M total silver and 0.04000 M total neutral ligand L. The only complex is AgL₂⁺. A high-impedance voltmeter reads E(right) − E(left) = +0.23664 V. Ignore junction potentials and activity corrections. Use 0.05916 V for 2.303RT/F.",
    parts: [
      {
        prompt:
          "Identify the cathode and the direction of electron flow if the circuit supplies current. Write the reduction half-reaction at that electrode.",
        solution:
          "The right electrode has the more positive reduction potential. At the **right cathode**, free silver ions consume electrons in Ag⁺ + e⁻ → Ag(s). Electrons would travel from the left electrode to the right through the external circuit. The left anode would supply them by silver oxidation.",
        criteria: [
          "Identifies the right cathode and electron flow from left to right.",
          "Writes a charge-balanced reduction with one electron.",
        ],
        lesson: "redox-balancing",
      },
      {
        prompt:
          "Use the voltage to calculate the free silver concentration on the left. Explain why the standard silver electrode potential is unnecessary.",
        solution:
          "Each half-cell has reduction potential E° + 0.05916 log₁₀[Ag⁺] when concentrations are expressed in M. Both use the same silver couple, so E° cancels from their difference.\n\nThe log of the right-to-left ratio is 0.23664/0.05916 = 4.000. Thus [Ag⁺]left = 0.01000/10⁴ = **1.000 × 10⁻⁶ M**.",
        criteria: [
          "Cancels equal standard potentials and uses the correct ratio.",
          "Obtains the much smaller free concentration on the left.",
        ],
        lesson: "nernst",
      },
      {
        prompt:
          "Write the two material balances for the left solution and estimate the overall formation constant for Ag⁺ + 2L ⇌ AgL₂⁺.",
        solution:
          "Silver balance gives [AgL₂⁺] = 0.01000 − 0.000001 = 0.009999 M. Ligand balance gives [L] = 0.04000 − 2(0.009999) = 0.020002 M.\n\nUsing free concentrations, the formation constant is [AgL₂⁺]/([Ag⁺][L]²) = 0.009999/(10⁻⁶ × 0.020002²) ≈ **2.50 × 10⁷** for the 1 M standard state.",
        criteria: [
          "Subtracts bound silver and twice that amount of ligand from their totals.",
          "Uses free ligand squared and free silver to evaluate the formation constant.",
        ],
        lesson: "coordination-chemistry",
      },
      {
        prompt:
          "The left solution is replaced with another of the same total silver concentration and 0.0600 M total ligand. Estimate the voltage change, including its sign. Assume nearly all the silver remains complexed.",
        solution:
          "Bound ligand remains close to 0.0200 M. The free ligand therefore increases from about 0.0200 to 0.0400 M. At fixed formation constant and nearly fixed complex concentration, [Ag⁺] varies as 1/[L]². It falls by a factor of four.\n\nThe right-to-left free silver ratio increases fourfold, so the voltage changes by 0.05916 log₁₀(4) = **+0.0356 V**. The new reading is about 0.2723 V.",
        criteria: [
          "Distinguishes doubling free ligand from the smaller increase in total ligand.",
          "Predicts a fourfold change in free silver and the resulting positive voltage change.",
        ],
        lesson: "nernst",
      },
    ],
  },
  "ionic-crystal": {
    intro:
      "An ionic solid has M²⁺ ions at all corners and all face centers of a conventional cubic cell. Divide the cell into eight equal smaller cubes. One F⁻ ion lies at the center of each smaller cube. The large cell edge is 546 pm, and the measured density is 3.18 g/cm³. Use Nₐ = 6.022 × 10²³ mol⁻¹ and M(F) = 19.00 g/mol.",
    parts: [
      {
        prompt:
          "Determine the empirical formula and the number of formula units in one conventional cell. Show the site counts.",
        solution:
          "Eight corners shared among eight cells contribute one metal ion. Six faces shared between pairs of cells contribute three more. All eight F⁻ centers lie strictly inside the cell, so each counts in full.\n\nFour M²⁺ and eight F⁻ give **MF₂**, with **four formula units per cell**. The charges sum to zero.",
        criteria: [
          "Counts four M²⁺ using the correct sharing factors and eight F⁻.",
          "Reduces to MF₂ and identifies four formula units.",
        ],
        lesson: "unit-cells",
      },
      {
        prompt:
          "Find the nearest M–F distance. How many M²⁺ neighbors are at this distance from each F⁻?",
        solution:
          "Use the F⁻ at fractional coordinates (¼, ¼, ¼). The displacement from the origin has length √3 × a/4 = **236 pm**. Each of the face centers (½, ½, 0), (½, 0, ½) and (0, ½, ½) is at the same distance.\n\nTogether with the corner this gives **four** nearest metal neighbors arranged tetrahedrally.",
        criteria: [
          "Obtains the separation from a three-dimensional displacement.",
          "Counts the corner and three equidistant face centers.",
        ],
        lesson: "unit-cells",
      },
      {
        prompt:
          "Infer the molar mass of M and identify the most likely metal. Candidates are Mg (24.31), Ca (40.08) and Sr (87.62), all in g/mol.",
        solution:
          "Convert the edge to 5.46 × 10⁻⁸ cm before cubing. The mass of one mole of cells is 3.18 × (5.46 × 10⁻⁸)³ × 6.022 × 10²³ ≈ 311.7 g.\n\nEach mole of cells contains four moles of MF₂. The formula mass is about 77.9 g/mol. Subtract 38.0 g/mol for the two fluorines. The result, **39.9 g/mol**, is closest to **Ca**.",
        criteria: [
          "Uses a consistent length unit and four formula units in the density calculation.",
          "Subtracts both anions and identifies calcium from the inferred mass.",
        ],
        lesson: "mole-map",
      },
      {
        prompt:
          "In a related solid, 3.00% of the metal ions are replaced by T³⁺ without any metal vacancies. Extra F⁻ ions occupy interstitial sites. Give the average composition per metal site and the mean number of extra F⁻ ions per conventional cell.",
        solution:
          "Replacing a +2 ion with a +3 ion adds one positive charge. One extra F⁻ compensates for each replacement. Per metal site the formula is **M₀.₉₇₀T₀.₀₃₀F₂.₀₃₀**.\n\nFour metal sites give 4 × 0.0300 = **0.120 extra F⁻ per cell** on average. This number describes many cells, each with a whole number of ions.",
        criteria: [
          "Balances the substitution by adding one F⁻ per T³⁺.",
          "Reports the composition and converts the extra anions to a per-cell average.",
        ],
        lesson: "unit-cells",
      },
    ],
  },
  "gas-at-equilibrium": {
    intro:
      "D(g) ⇌ 2 M(g) is the only reaction in a sealed rigid vessel of ideal gases. The amount initially loaded as pure D would exert 1.000 bar at 300.0 K without dissociation. At each temperature the system is allowed to equilibrate. Use 1 bar as the standard pressure.",
    headers: ["Temperature", "Total equilibrium pressure"],
    rows: [
      ["300.0 K", "1.400 bar"],
      ["360.0 K", "2.040 bar"],
    ],
    parts: [
      {
        prompt:
          "Let α be the fraction of the original D that has dissociated. Relate the total pressure to α and the pressure P₀(T) of the undissociated sample. Find α at each temperature.",
        solution:
          "If n₀ was loaded, the equilibrium amounts are n₀(1 − α) of D and 2n₀α of M. The total pressure at fixed volume is **P₀(T)(1 + α)**.\n\nAt 300.0 K, α = 1.400/1.000 − 1 = **0.400**. At 360.0 K even the undissociated sample would exert 1.000 × 360/300 = 1.200 bar. Thus α = 2.040/1.200 − 1 = **0.700**.",
        criteria: [
          "Derives the total amount or pressure from stoichiometry.",
          "Corrects the reference pressure for temperature and gets both fractions.",
        ],
        lesson: "ideal-gas",
      },
      {
        prompt:
          "Determine both partial pressures and Kp at each temperature. Use the numerical pressure ratios relative to the standard pressure.",
        solution:
          "Multiply P₀ by 1 − α for D and by 2α for M. At 300.0 K, P(D) = 0.600 bar and P(M) = 0.800 bar. At 360.0 K they are 0.360 and 1.680 bar.\n\nThe pressure expression has the M term squared. Kp at 300.0 K is 0.800²/0.600 = **1.07**. At 360.0 K it is 1.680²/0.360 = **7.84**. The two partial pressures sum to the measured total in each case.",
        criteria: [
          "Uses each temperature’s own reference pressure for both species.",
          "Squares the M term and evaluates both constants.",
        ],
        lesson: "kc-and-kp",
      },
      {
        prompt:
          "Estimate ΔH° assuming it is constant over this range. Use ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂), with R = 8.314 J/(mol·K). Explain the sign using the observed equilibrium change.",
        solution:
          "Keep unrounded constants. The logarithm ln(7.84/1.06667) ≈ 1.995. The temperature factor 1/300 − 1/360 is positive, so the enthalpy is positive too.\n\nΔH° = 8.314 × 1.995/(1/300 − 1/360) ≈ **+29.9 kJ/mol**. Increasing temperature favors dissociation, as expected for an endothermic direction.",
        criteria: [
          "Uses the natural logarithm and absolute temperatures to obtain the enthalpy in consistent units.",
          "Justifies the positive sign from the change in K with temperature.",
        ],
        lesson: "gibbs-spontaneity",
      },
      {
        prompt:
          "At 360 K compare adding an inert gas at fixed volume with adding it under a movable piston at fixed total pressure. Predict any change in α after equilibrium returns and justify it using Qp.",
        solution:
          "With fixed volume and temperature, adding inert gas leaves both reacting partial pressures unchanged. Qp stays at Kp, so **α is unchanged**.\n\nWith total pressure held fixed, the piston moves out. Immediately both reacting partial pressures fall by the same factor f below one. Then Qp changes by f²/f = f and falls below Kp. Net dissociation follows and **α increases**.",
        criteria: [
          "Explains the fixed-volume case using partial pressures.",
          "Shows how dilution of both reacting gases reduces Qp and predicts the resulting shift.",
        ],
        lesson: "le-chatelier",
      },
    ],
  },
  "four-alcohols": {
    intro:
      "An unknown saturated, acyclic alcohol has formula C₄H₁₀O. Analysis of its oxidation product shows a ketone with the same carbon skeleton. A separate sample of the original alcohol rotates plane-polarized light. Assume a primary alcohol gives an aldehyde or carboxylic acid, a secondary alcohol gives a ketone and a tertiary alcohol does not give a carbonyl without breaking a C–C bond.",
    parts: [
      {
        prompt:
          "List the constitutional isomers of the alcohol consistent with the molecular formula before using the oxidation result. Use names or condensed structures. Do not list individual enantiomers yet.",
        solution:
          "Start with a four-carbon chain. The two ends are equivalent and the two middle carbons are equivalent. The choices are **butan-1-ol** and **butan-2-ol**.\n\nFor the branched carbon skeleton, the three terminal methyl groups are equivalent. Put OH on one terminal carbon or on the central carbon to give **2-methylpropan-1-ol** and **2-methylpropan-2-ol**. Ethers have the same formula but fail the alcohol condition.",
        criteria: [
          "Lists both distinct straight-chain alcohols.",
          "Lists both branched alcohols without duplicating equivalent positions.",
        ],
        lesson: "functional-groups",
      },
      {
        prompt:
          "Identify the unknown alcohol and its oxidation product. Explain why the other constitutional isomers fail.",
        solution:
          "Only **butan-2-ol** has the OH-bearing carbon bonded to two other carbons and one hydrogen. Its oxidation product is **butan-2-one**, CH₃COCH₂CH₃. The two primary alcohols would have a terminal carbonyl, and the tertiary alcohol has no hydrogen on the carbon bearing OH.",
        criteria: [
          "Identifies the secondary alcohol and the ketone.",
          "Uses substitution at the OH-bearing carbon to exclude the other three structures.",
        ],
        lesson: "functional-groups",
      },
      {
        prompt:
          "A Fischer projection of one enantiomer has CH₃ on top, CH₂CH₃ below, OH on the left and H on the right. Assign its configuration with priorities. Does this assignment alone predict the sign of its rotation?",
        solution:
          "OH comes first. The ethyl carbon has C,H,H in its next layer, so it outranks the methyl carbon with H,H,H. H is fourth. The 1 → 2 → 3 path runs left → bottom → top, counterclockwise. The horizontal H points toward you, so reverse the result to obtain **R**.\n\nThe **sign cannot be predicted from R/S** alone. It must be measured or supplied for this substance under the specified conditions.",
        criteria: [
          "Ranks OH, ethyl, methyl, H and reverses the Fischer reading to get R.",
          "Distinguishes absolute configuration from the measured sign of rotation.",
        ],
        lesson: "stereochemistry",
      },
      {
        prompt:
          "At the same concentration, path length, temperature and wavelength, a pure R reference gives a rotation of −12.0° and the unknown gives −3.00°. Assume the sample contains only these two enantiomers and that their contributions add linearly. Find both percentages.",
        solution:
          "The pure S sample would give +12.0°. Let r and s be the mole fractions of R and S. Then −12.0r + 12.0s = −3.00. This gives r − s = 0.250, the enantiomeric excess of R.\n\nSince r + s = 1, the fractions are r = 0.625 and s = 0.375. The sample is **62.5% R and 37.5% S**. A 25% excess refers to the difference between the two percentages.",
        criteria: [
          "Uses opposite rotations or computes the signed excess correctly.",
          "Combines the excess with the total to obtain both fractions.",
        ],
        lesson: "stereochemistry",
      },
    ],
  },
};
