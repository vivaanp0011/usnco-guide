import type { Problem } from "@/lib/types";

/** Original equilibrium practice problems. */
export const equilibriumProblems: Problem[] = [
  {
    id: "eq-01",
    topic: "equilibrium",
    topics: ["equilibrium", "expressions"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "For $\\mathrm{2NO_2(g) \\rightleftharpoons N_2O_4(g)}$, which expression for $K_c$ is correct at equilibrium?",
    choices: [
      "$K_c = \\dfrac{[\\mathrm{N_2O_4}]}{[\\mathrm{NO_2}]}$",
      "$K_c = \\dfrac{[\\mathrm{N_2O_4}]}{[\\mathrm{NO_2}]^2}$",
      "$K_c = \\dfrac{2[\\mathrm{N_2O_4}]}{[\\mathrm{NO_2}]^2}$",
      "$K_c = [\\mathrm{N_2O_4}] - [\\mathrm{NO_2}]^2$",
    ],
    answer: "B",
    hints: [
      "Coefficients in the balanced equation become exponents in the mass-action expression.",
      "Products go in the numerator; reactants in the denominator.",
    ],
    solution:
      "$K_c = [\\mathrm{N_2O_4}]/[\\mathrm{NO_2}]^2$. Stoichiometric coefficients are exponents, not factors multiplying the brackets.",
    commonWrongApproaches:
      "Choosing (C) treats the coefficient 2 as a multiplier outside the concentration term.",
    tags: ["Kc"],
  },
  {
    id: "eq-02",
    topic: "equilibrium",
    topics: ["equilibrium", "heterogeneous"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "Both solids are present at equilibrium in CaCO₃(s) ⇌ CaO(s) + CO₂(g). Use the classroom convention of inserting pressures in atm for Kₚ. Which statement is correct?",
    choices: [
      "Doubling the mass of CaO(s) doubles Kₚ.",
      "A catalyst changes Kₚ.",
      "Adding CaCO₃(s) increases the equilibrium pressure at fixed temperature.",
      "Kₚ is numerically equal to the partial pressure of CO₂ in atm.",
    ],
    answer: "D",
    hints: [
      "Pure solids do not appear in equilibrium expressions.",
      "At fixed $T$, a catalyst does not change $K$.",
    ],
    solution:
      "Pure solids are omitted: $K_p = P_{\\mathrm{CO_2}}$. Adding solid at fixed volume and $T$ does not change the equilibrium pressure. Catalysts do not change $K_p$.",
    tags: ["heterogeneous"],
  },
  {
    id: "eq-03",
    topic: "equilibrium",
    topics: ["equilibrium", "Kc"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "At $400\\,\\mathrm{K}$, $\\mathrm{H_2(g) + I_2(g) \\rightleftharpoons 2HI(g)}$ has equilibrium concentrations $[\\mathrm{H_2}]=0.050\\,\\mathrm{M}$, $[\\mathrm{I_2}]=0.050\\,\\mathrm{M}$, $[\\mathrm{HI}]=0.40\\,\\mathrm{M}$. Compute $K_c$.",
    answer: 64,
    tolerance: 1,
    hints: ["Use $K_c = [\\mathrm{HI}]^2/([\\mathrm{H_2}][\\mathrm{I_2}])$."],
    solution:
      "Square the HI concentration and divide by the product of the two reactant concentrations. $K_c=(0.40)^2/[(0.050)(0.050)]=0.16/0.0025=64$.",
    tags: ["calculation"],
  },
  {
    id: "eq-04",
    topic: "equilibrium",
    topics: ["equilibrium", "Kp"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{N_2O_4(g) \\rightleftharpoons 2NO_2(g)}$ at equilibrium, $P_{\\mathrm{N_2O_4}}=0.20\\,\\mathrm{atm}$ and $P_{\\mathrm{NO_2}}=0.80\\,\\mathrm{atm}$. Find $K_p$.",
    answer: 3.2,
    tolerance: 0.05,
    hints: ["Read the coefficient on NO₂ before substituting the partial pressures."],
    solution:
      "Two NO₂ molecules are produced for every N₂O₄ that reacts. Square the NO₂ pressure only. With pressures relative to 1 atm, Kₚ = (0.80)²/0.20 = 3.2. Using the pressure ratio without squaring would give 4.0.",
    tags: ["Kp"],
  },
  {
    id: "eq-05",
    topic: "equilibrium",
    topics: ["equilibrium", "Q"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For $\\mathrm{N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)}$, $K_c = 0.50$. A mixture has $Q_c = 1.5$. Which direction must the reaction shift to reach equilibrium?",
    choices: [
      "Forward (toward $\\mathrm{NH_3}$)",
      "Reverse (toward $\\mathrm{N_2}$ and $\\mathrm{H_2}$)",
      "No shift",
      "Direction depends only on a catalyst",
    ],
    answer: "B",
    hints: ["When $Q > K$, there is proportionally too much product."],
    solution:
      "$Q_c > K_c$, so the mixture is product-heavy relative to equilibrium. The reaction shifts **reverse** to reduce $Q$ toward $0.50$.",
    commonWrongApproaches:
      "Memorizing the wrong inequality direction ($Q>K$ forward) is a common slip.",
    tags: ["reaction quotient"],
  },
  {
    id: "eq-06",
    topic: "equilibrium",
    topics: ["equilibrium", "manipulation"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{A(g) \\rightleftharpoons B(g)}$, $K = 4.0$. For $\\mathrm{B(g) \\rightleftharpoons A(g)}$, find $K'$.",
    answer: 0.25,
    tolerance: 0.01,
    hints: ["Reversing a reaction inverts the mass-action ratio."],
    solution:
      "The forward equilibrium ratio [B]/[A] is 4. The reverse reaction exchanges the numerator and denominator, so the reverse constant is 1/4 = 0.25. The product of the two constants must be one.",
    tags: ["manipulating K"],
  },
  {
    id: "eq-07",
    topic: "equilibrium",
    topics: ["equilibrium", "manipulation"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{2SO_2(g) + O_2(g) \\rightleftharpoons 2SO_3(g)}$, $K_c = 1.0\\times 10^4$ at a given $T$. Halving all coefficients gives $\\mathrm{SO_2(g) + \\tfrac{1}{2}O_2(g) \\rightleftharpoons SO_3(g)}$. Find $K'$.",
    answer: 100,
    tolerance: 2,
    hints: ["Scaling stoichiometry by $1/2$ raises $K$ to the $1/2$ power."],
    solution:
      "Halving every coefficient halves each exponent in the mass-action ratio. The new expression is the square root of the old one, so the new constant is 100. Check by doubling the new equation and squaring 100.",
    tags: ["manipulating K"],
  },
  {
    id: "eq-08",
    topic: "equilibrium",
    topics: ["equilibrium", "ICE"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "In a sealed vessel, H₂(g) + I₂(g) ⇌ 2HI(g) has Kc = 36.0. Initially [H₂] = [I₂] = 0.800 M and [HI] = 0.400 M. Find [HI] at equilibrium in mol/L.",
    answer: 1.5,
    tolerance: 0.005,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Use Q to decide which way the concentrations change. Are the two reactant concentrations equal throughout?",
      "If x M of H₂ reacts, the concentrations become 0.800 − x, 0.800 − x and 0.400 + 2x. Take a square root after writing Kc.",
    ],
    solution:
      "Initially Q = (0.400/0.800)² = 0.250, below 36.0. The reaction moves toward HI.\n\nBoth reactants lose x M as HI gains 2x M. The positive square root gives 6 = (0.400 + 2x)/(0.800 − x). Solving gives x = 0.550 M. Thus [HI] = 0.400 + 2(0.550) = **1.50 M**.\n\nBoth reactants end at 0.250 M, and (1.50/0.250)² = 36.0.",
    tags: ["ICE"],
    commonWrongApproaches:
      "2x gives only the increase in [HI]. There was already product in the vessel.",
  },
  {
    id: "eq-09",
    topic: "equilibrium",
    topics: ["equilibrium", "ICE"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "For 2A(g) ⇌ B(g), Kc = 2.00. A rigid vessel initially contains 1.50 M B and no A. Find the equilibrium concentration of B in mol/L.",
    answer: 1.125,
    tolerance: 0.0051,
    hints: [
      "The vessel starts with only product. Each mole of B that dissociates makes two moles of A.",
      "Take x to be the decrease in [B]. Substitute [B] = 1.50 − x and [A] = 2x into Kc.",
    ],
    solution:
      "The reaction runs in reverse, so [A] increases by 2x as [B] drops by x. The expression 2 = (1.50 − x)/(2x)² gives 8x² + x − 1.50 = 0.\n\nThe roots are 0.375 and −0.500. A negative x would give a negative final [A]. The physical solution gives [B] = 1.50 − 0.375 = **1.125 M**. Check that 1.125/0.750² = 2.00.",
    tags: ["ICE"],
    answerUnit: "M",
    requireUnit: false,
    commonWrongApproaches:
      "An initially empty reactant column rules out a net change toward more product.",
  },
  {
    id: "eq-10",
    topic: "equilibrium",
    topics: ["equilibrium", "approximation"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For an ICE calculation, 0.040 M of an initial 1.00 M reactant is consumed. What percentage of its starting concentration was consumed?",
    choices: ["40%", "0.40%", "4.0%", "0.040%"],
    answer: "C",
    hints: ["Percent change is $100\\times x/C_0$."],
    solution:
      "The fraction consumed is 0.040/1.00 = 0.040. Multiply by 100 to express that fraction as 4.0%. Compare with the starting concentration, before subtracting the change.",
    tags: ["approximation"],
  },
  {
    id: "eq-11",
    topic: "equilibrium",
    topics: ["equilibrium", "Le Chatelier"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "An **exothermic** reaction at equilibrium has fixed stoichiometry in a closed system. Which change **increases** the numerical value of $K$?",
    choices: [
      "Decrease temperature",
      "Increase temperature",
      "Add a catalyst",
      "Compress the mixture at constant $T$ without changing composition",
    ],
    answer: "A",
    hints: [
      "Only temperature changes $K$ among these choices.",
      "Heat is effectively a product in an exothermic reaction.",
    ],
    solution:
      "Lowering $T$ favors products for an exothermic reaction, increasing $K$. Raising $T$ decreases $K$. Catalysts and pressure changes at fixed composition do not change $K$.",
    tags: ["Le Chatelier"],
  },
  {
    id: "eq-12",
    topic: "equilibrium",
    topics: ["equilibrium", "Le Chatelier"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "An ideal gas mixture at equilibrium for N₂O₄(g) ⇌ 2 NO₂(g) expands to twice its volume at fixed temperature. After equilibrium is restored, how has the number of moles of NO₂ changed?",
    choices: [
      "Increases",
      "Decreases",
      "Unchanged",
      "Depends only on whether a catalyst is present",
    ],
    answer: "A",
    hints: ["Volume increase favors the side with more moles of gas."],
    solution:
      "Immediately after expansion each concentration halves. The numerator of Q falls by a factor of four and the denominator by two, so Q = K/2. A forward shift forms additional NO₂, increasing its amount even as dilution lowers its concentration.",
    tags: ["pressure"],
  },
  {
    id: "eq-13",
    topic: "equilibrium",
    topics: ["equilibrium", "Kp Kc"],
    difficulty: 2,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{H_2(g) + I_2(g) \\rightleftharpoons 2HI(g)}$ at $298\\,\\mathrm{K}$, $\\Delta n = 0$. If $K_c = 64$, what is $K_p$?",
    answer: 64,
    tolerance: 1,
    hints: ["When $\\Delta n = 0$, $K_p$ and $K_c$ are equal."],
    solution:
      "There are two moles of gas on each side. Replacing every concentration by its ideal-gas pressure divided by RT gives two factors of RT on top and two below. They cancel, so Kp = Kc = **64** at this temperature.",
    tags: ["Kp Kc"],
  },
  {
    id: "eq-14",
    topic: "equilibrium",
    topics: ["equilibrium", "Kp Kc"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)}$ at $500\\,\\mathrm{K}$, $K_c = 0.10$. Use $R = 0.0821\\,\\mathrm{L\\,atm\\,mol^{-1}\\,K^{-1}}$ and $\\Delta n = -2$. Find $K_p$.",
    answer: 0.00005934,
    tolerance: 6.5e-7,
    hints: ["$K_p = K_c (RT)^{\\Delta n}$.", "$RT = 0.0821\\times 500 = 41.05$."],
    solution:
      "Four gas coefficients on the left and two on the right give Δn = −2. In Kp = Kc(RT)^(Δn), this puts two factors of RT in the denominator.\n\nWith RT = 0.0821 × 500 = 41.05, Kp = 0.10/(41.05)² ≈ **5.93 × 10⁻⁵**.",
    tags: ["Kp Kc"],
  },
  {
    id: "eq-15",
    topic: "equilibrium",
    topics: ["equilibrium", "Q"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{CO(g) + 2H_2(g) \\rightleftharpoons CH_3OH(g)}$, at a moment $P_{\\mathrm{CO}}=1.0\\,\\mathrm{atm}$, $P_{\\mathrm{H_2}}=2.0\\,\\mathrm{atm}$, $P_{\\mathrm{CH_3OH}}=0.50\\,\\mathrm{atm}$, compute $Q_p$.",
    answer: 0.125,
    tolerance: 0.001,
    hints: ["$Q_p = P_{\\mathrm{CH_3OH}}/(P_{\\mathrm{CO}} P_{\\mathrm{H_2}}^2)$."],
    solution:
      "Start with methanol pressure in the numerator. CO contributes one factor of pressure to the denominator and hydrogen contributes two. Thus Qp = 0.50/(1.0 × 2.0²) = **0.125**. These are the current pressures, so the value need not equal Kp.",
    tags: ["Q"],
  },
  {
    id: "eq-16",
    topic: "equilibrium",
    topics: ["equilibrium", "approximation"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A weak base B has Kb = 1.0 × 10⁻⁶. Use x ≈ √(Kb C) to estimate [OH⁻]. Which starting concentration C gives an estimated change of 1%?",
    choices: ["1.0 × 10⁻⁴ M", "1.0 × 10⁻³ M", "1.0 × 10⁻¹ M", "1.0 × 10⁻² M"],
    answer: "D",
    hints: [
      "The test compares x/C to 0.010.",
      "Square the equation √(Kb/C) = 0.010 and solve for C.",
    ],
    solution:
      "Using x/C ≈ √(Kb/C), a fractional change of 0.010 requires C = Kb/(0.010)² = 0.010 M. Back-substitution gives x ≈ 0.00010 M.",
    tags: ["approximation"],
  },
  {
    id: "eq-17",
    topic: "equilibrium",
    topics: ["equilibrium", "Le Chatelier"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq) is at equilibrium. More Fe³⁺ is added at constant temperature with negligible volume change. What happens to [FeSCN²⁺] after equilibration?",
    choices: [
      "Increases",
      "Decreases",
      "Stays the same",
      "The equilibrium constant $K_c$ increases",
    ],
    answer: "A",
    hints: [
      "The added ion is a reactant. Where does it appear in the quotient?",
      "Compare the new value of Q with K at the same temperature.",
    ],
    solution:
      "The denominator of Q = [FeSCN²⁺]/([Fe³⁺][SCN⁻]) increases immediately, making Q smaller than K. The forward reaction forms additional FeSCN²⁺ until Q again equals K.",
    tags: ["Le Chatelier"],
  },
  {
    id: "eq-18",
    topic: "equilibrium",
    topics: ["equilibrium", "ICE"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) has Kc = 0.040. A rigid vessel initially contains only 1.0 M PCl₅. Find the equilibrium concentration of chlorine gas in mol/L to three significant figures.",
    answer: 0.181,
    tolerance: 0.0009,
    hints: [
      "ICE: $[\\mathrm{PCl_5}]=1-x$, $[\\mathrm{PCl_3}]=[\\mathrm{Cl_2}]=x$, so $K_c = x^2/(1-x)$.",
      "Small-$x$ gives $x \\approx \\sqrt{K_c} = 0.20$, but $x/1.0 = 20\\%$, which fails the usual 5% rule.",
      "Use the quadratic: $x^2 + K_c x - K_c = 0$ and take the physically meaningful positive root.",
    ],
    solution:
      "$x^2/(1-x)=0.040 \\Rightarrow x^2 + 0.040x - 0.040 = 0$. The positive root is $x = (-0.040 + \\sqrt{0.00160 + 0.16})/2 \\approx 0.181\\,\\mathrm{M}$, so $[\\mathrm{Cl_2}] \\approx 0.181\\,\\mathrm{M}$. The approximation $x \\approx \\sqrt{K_c} = 0.20$ is tempting but $x/C_0 = 20\\%$, so omitting $x$ from the denominator is not justified here.",
    tags: ["ICE", "approximation"],
    answerUnit: "M",
    requireUnit: false,
  },
  {
    id: "eq-19",
    topic: "equilibrium",
    topics: ["equilibrium", "combined"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question: "At the same temperature A ⇌ B has K₁ = 2 and B ⇌ C has K₂ = 3. What is K for A ⇌ C?",
    choices: ["5", "1.5", "6", "0.67"],
    answer: "C",
    hints: ["Adding reactions multiplies their equilibrium constants."],
    solution:
      "The product ([B]/[A])([C]/[B]) cancels the intermediate and leaves [C]/[A]. Multiply the two values to get 2 × 3 = 6. Adding constants would leave no such cancellation.",
    tags: ["manipulating K"],
  },
  {
    id: "eq-20",
    topic: "equilibrium",
    topics: ["equilibrium", "conceptual"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "Which statement about catalysts and equilibrium is **correct**?",
    choices: [
      "A catalyst increases $K$ because it speeds up the forward reaction more.",
      "A catalyst increases the yield of product at equilibrium.",
      "A catalyst shifts equilibrium toward products for exothermic reactions.",
      "A catalyst reduces the time to reach equilibrium but does not change $K$.",
    ],
    answer: "D",
    hints: [
      "Can a different reaction pathway change the standard free energies of the initial and final states?",
    ],
    solution:
      "A catalyst gives access to an alternative pathway in both directions. The standard reaction free energy stays fixed, so K and the equilibrium composition stay fixed at the same temperature.",
    tags: ["conceptual"],
  },
];
