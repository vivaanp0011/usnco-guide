import type { Problem } from "@/lib/types";

/** Twenty original equilibrium practice problems (independently checked). */
export const equilibriumProblems: Problem[] = [
  {
    id: "eq-01",
    title: "Kc expression for 2 NO₂ ⇌ N₂O₄",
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
    title: "For CaCO 3(s) ⇌ CaO(s) + CO 2(g) at equilibrium in a closed vessel, w…",
    topic: "equilibrium",
    topics: ["equilibrium", "heterogeneous"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "For $\\mathrm{CaCO_3(s) \\rightleftharpoons CaO(s) + CO_2(g)}$ at equilibrium in a closed vessel, which statement is correct?",
    choices: [
      "$K_p$ includes the activities of $\\mathrm{CaCO_3}$ and $\\mathrm{CaO}$.",
      "$K_p = P_{\\mathrm{CO_2}}$ when partial pressures are in atm.",
      "Adding more $\\mathrm{CaCO_3(s)}$ increases $P_{\\mathrm{CO_2}}$ at constant temperature.",
      "A catalyst increases $K_p$.",
    ],
    answer: "B",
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
    title: "At 400 , K, H 2(g) + I 2(g) ⇌ 2HI(g) has equilibrium concentrations […",
    topic: "equilibrium",
    topics: ["equilibrium", "Kc"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "At $400\\,\\mathrm{K}$, $\\mathrm{H_2(g) + I_2(g) \\rightleftharpoons 2HI(g)}$ has equilibrium concentrations $[\\mathrm{H_2}]=0.050\\,\\mathrm{M}$, $[\\mathrm{I_2}]=0.050\\,\\mathrm{M}$, $[\\mathrm{HI}]=0.40\\,\\mathrm{M}$. Compute $K_c$.",
    answer: 64,
    tolerance: 1,
    hints: [
      "Use $K_c = [\\mathrm{HI}]^2/([\\mathrm{H_2}][\\mathrm{I_2}])$.",
    ],
    solution:
      "$K_c = (0.40)^2/(0.050)(0.050) = 0.16/0.0025 = 64$.",
    tags: ["calculation"],
  },
  {
    id: "eq-04",
    title: "For N 2O 4(g) ⇌ 2NO 2(g) at equilibrium, P N 2O 4 =0.20 , atm and P N…",
    topic: "equilibrium",
    topics: ["equilibrium", "Kp"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{N_2O_4(g) \\rightleftharpoons 2NO_2(g)}$ at equilibrium, $P_{\\mathrm{N_2O_4}}=0.20\\,\\mathrm{atm}$ and $P_{\\mathrm{NO_2}}=0.80\\,\\mathrm{atm}$. Find $K_p$.",
    answer: 3.2,
    tolerance: 0.05,
    hints: ["$K_p = P_{\\mathrm{NO_2}}^2 / P_{\\mathrm{N_2O_4}}$."],
    solution: "$K_p = (0.80)^2/0.20 = 3.2$.",
    tags: ["Kp"],
  },
  {
    id: "eq-05",
    title: "For N 2(g) + 3H 2(g) ⇌ 2NH 3(g), K c = 0.50. A mixture has Q c = 1.5.…",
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
    hints: [
      "When $Q > K$, there is proportionally too much product.",
    ],
    solution:
      "$Q_c > K_c$, so the mixture is product-heavy relative to equilibrium. The reaction shifts **reverse** to reduce $Q$ toward $0.50$.",
    commonWrongApproaches:
      "Memorizing the wrong inequality direction ($Q>K$ forward) is a common slip.",
    tags: ["reaction quotient"],
  },
  {
    id: "eq-06",
    title: "For A(g) ⇌ B(g), K = 4.0. For B(g) ⇌ A(g), find K'.",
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
    solution: "$K' = 1/K = 0.25$.",
    tags: ["manipulating K"],
  },
  {
    id: "eq-07",
    title: "For 2SO 2(g) + O 2(g) ⇌ 2SO 3(g), K c = 1.0 times 10 4 at a given T. …",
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
    solution: "$K' = K_c^{1/2} = (10^4)^{1/2} = 100$.",
    tags: ["manipulating K"],
  },
  {
    id: "eq-08",
    title: "H 2(g) + I 2(g) ⇌ 2HI(g), K c=64. Start with 1.00 , M of each reactan…",
    topic: "equilibrium",
    topics: ["equilibrium", "ICE"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "$\\mathrm{H_2(g) + I_2(g) \\rightleftharpoons 2HI(g)}$, $K_c=64$. Start with $1.00\\,\\mathrm{M}$ of each reactant and no $\\mathrm{HI}$. Find $[\\mathrm{HI}]$ at equilibrium ($\\mathrm{mol\\,L^{-1}}$).",
    answer: 1.6,
    tolerance: 0.05,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Let $x$ be the change in $[\\mathrm{H_2}]$: $[\\mathrm{HI}]=2x$, $[\\mathrm{H_2}]=1-x$.",
      "Solve $64 = (2x)^2/(1-x)^2$.",
    ],
    solution:
      "$\\sqrt{64} = 2x/(1-x) \\Rightarrow 8(1-x)=2x \\Rightarrow x=0.80\\,\\mathrm{M}$, so $[\\mathrm{HI}]=1.6\\,\\mathrm{M}$.",
    tags: ["ICE"],
  },
  {
    id: "eq-09",
    title: "For 2A(g) ⇌ B(g), K c=4.0. Start with [ A] 0=2.0 , M, no B. Find [ B]…",
    topic: "equilibrium",
    topics: ["equilibrium", "ICE"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{2A(g) \\rightleftharpoons B(g)}$, $K_c=4.0$. Start with $[\\mathrm{A}]_0=2.0\\,\\mathrm{M}$, no $\\mathrm{B}$. Find $[\\mathrm{B}]$ at equilibrium ($\\mathrm{mol\\,L^{-1}}$).",
    answer: 0.78,
    tolerance: 0.04,
    hints: [
      "ICE: $[\\mathrm{A}]=2.0-2x$, $[\\mathrm{B}]=x$, $K_c = x/(2.0-2x)^2$.",
      "Gives quadratic $16x^2 - 33x + 16 = 0$.",
    ],
    solution:
      "$4 = x/(4(1-x)^2) \\Rightarrow 16(1-x)^2 = x \\Rightarrow 16x^2 -33x +16=0$. Physical root: $x = (33-\\sqrt{65})/32 \\approx 0.78\\,\\mathrm{M} = [\\mathrm{B}]$.",
    tags: ["ICE"],
  },
  {
    id: "eq-10",
    title: "In an ICE table, x=0.040 , M is subtracted from C 0=1.00 , M. What is…",
    topic: "equilibrium",
    topics: ["equilibrium", "approximation"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "In an ICE table, $x=0.040\\,\\mathrm{M}$ is subtracted from $C_0=1.00\\,\\mathrm{M}$. What is the percent change in that concentration?",
    choices: ["4.0%", "0.40%", "40%", "0.040%"],
    answer: "A",
    hints: ["Percent change is $100\\times x/C_0$."],
    solution: "$(0.040/1.00)\\times 100\\% = 4.0\\%$.",
    tags: ["approximation"],
  },
  {
    id: "eq-11",
    title: "An exothermic reaction at equilibrium has fixed stoichiometry in a cl…",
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
    title: "At equilibrium for N 2O 4(g) ⇌ 2NO 2(g) in a closed cylinder with a m…",
    topic: "equilibrium",
    topics: ["equilibrium", "Le Chatelier"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "At equilibrium for $\\mathrm{N_2O_4(g) \\rightleftharpoons 2NO_2(g)}$ in a closed cylinder with a movable piston, the volume is slowly doubled at constant $T$ (expansion against negligible external pressure). What happens to the equilibrium amount of $\\mathrm{NO_2}$?",
    choices: ["Increases", "Decreases", "Unchanged", "Depends only on whether a catalyst is present"],
    answer: "A",
    hints: [
      "Volume increase favors the side with more moles of gas.",
    ],
    solution:
      "The product side has more gas molecules. Expansion shifts toward $\\mathrm{NO_2}$, increasing its equilibrium amount.",
    tags: ["pressure"],
  },
  {
    id: "eq-13",
    title: "For H 2(g) + I 2(g) ⇌ 2HI(g) at 298 , K, Delta n = 0. If K c = 64, wh…",
    topic: "equilibrium",
    topics: ["equilibrium", "Kp Kc"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{H_2(g) + I_2(g) \\rightleftharpoons 2HI(g)}$ at $298\\,\\mathrm{K}$, $\\Delta n = 0$. If $K_c = 64$, what is $K_p$?",
    answer: 64,
    tolerance: 1,
    hints: ["When $\\Delta n = 0$, $K_p$ and $K_c$ are equal."],
    solution:
      "$K_p = K_c (RT)^{\\Delta n}$ with $\\Delta n=0$, so $K_p = K_c = 64$.",
    tags: ["Kp Kc"],
  },
  {
    id: "eq-14",
    title: "For N 2(g) + 3H 2(g) ⇌ 2NH 3(g) at 500 , K, K c = 0.10. Use R = 0.082…",
    topic: "equilibrium",
    topics: ["equilibrium", "Kp Kc"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)}$ at $500\\,\\mathrm{K}$, $K_c = 0.10$. Use $R = 0.0821\\,\\mathrm{L\\,atm\\,mol^{-1}\\,K^{-1}}$ and $\\Delta n = -2$. Find $K_p$.",
    answer: 0.000059,
    tolerance: 0.00001,
    hints: [
      "$K_p = K_c (RT)^{\\Delta n}$.",
      "$RT = 0.0821\\times 500 = 41.05$.",
    ],
    solution:
      "$K_p = 0.10 \\times (41.05)^{-2} = 0.10/1684 \\approx 5.9\\times 10^{-5}$.",
    tags: ["Kp Kc"],
  },
  {
    id: "eq-15",
    title: "For CO(g) + 2H 2(g) ⇌ CH 3OH(g), at a moment P CO =1.0 , atm, P H 2 =…",
    topic: "equilibrium",
    topics: ["equilibrium", "Q"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{CO(g) + 2H_2(g) \\rightleftharpoons CH_3OH(g)}$, at a moment $P_{\\mathrm{CO}}=1.0\\,\\mathrm{atm}$, $P_{\\mathrm{H_2}}=2.0\\,\\mathrm{atm}$, $P_{\\mathrm{CH_3OH}}=0.50\\,\\mathrm{atm}$, compute $Q_p$.",
    answer: 0.125,
    tolerance: 0.01,
    hints: [
      "$Q_p = P_{\\mathrm{CH_3OH}}/(P_{\\mathrm{CO}} P_{\\mathrm{H_2}}^2)$.",
    ],
    solution:
      "$Q_p = 0.50/(1.0 \\times 2.0^2) = 0.50/4.0 = 0.125$.",
    tags: ["Q"],
  },
  {
    id: "eq-16",
    title: "Weak base B has K b = 1.0 times 10 -6. You approximate [ B] ≈ C 0 whe…",
    topic: "equilibrium",
    topics: ["equilibrium", "approximation"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Weak base $\\mathrm{B}$ has $K_b = 1.0\\times 10^{-6}$. You approximate $[\\mathrm{B}] \\approx C_0$ when solving for $[\\mathrm{OH^-}]$ from ICE. Which initial concentration makes the 5% rule **most likely** valid?",
    choices: ["0.010 M", "0.10 M", "1.0 M", "10. M"],
    answer: "D",
    hints: [
      "Smaller relative change in concentration when $C_0$ is large compared to $x$.",
    ],
    solution:
      "The percent-ionization approximation improves when $C_0 \\gg x$. For tiny $K_b$, larger $C_0$ (10. M) keeps $x/C_0$ smallest, so omitting $x$ from the denominator is safest.",
    tags: ["approximation"],
  },
  {
    id: "eq-17",
    title: "A student adds a few drops of aqueous Fe 3+ (from Fe(NO 3) 3) to an e…",
    topic: "equilibrium",
    topics: ["equilibrium", "Le Chatelier"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "A student adds a few drops of aqueous $\\mathrm{Fe^{3+}}$ (from $\\mathrm{Fe(NO_3)_3}$) to an equilibrium mixture of $\\mathrm{Fe^{3+}(aq) + SCN^-(aq) \\rightleftharpoons FeSCN^{2+}(aq)}$ at constant volume. Assume the added solution is dilute enough that the solvent volume change is negligible and all species remain dissolved. What happens to $[\\mathrm{FeSCN^{2+}}]$ at the new equilibrium?",
    choices: [
      "Increases",
      "Decreases",
      "Stays the same",
      "The equilibrium constant $K_c$ increases",
    ],
    answer: "A",
    hints: [
      "Only dissolved species appear in $Q$ and $K_c$; adding $\\mathrm{Fe^{3+}}$ is a concentration stress.",
      "The forward reaction consumes $\\mathrm{Fe^{3+}}$ and $\\mathrm{SCN^-}$ to form the complex.",
    ],
    solution:
      "Adding $\\mathrm{Fe^{3+}}$ raises $Q$ above $K_c$, so the reaction shifts to the right until $Q$ returns to $K_c$. At the new equilibrium $[\\mathrm{FeSCN^{2+}}]$ is higher. Temperature is unchanged, so $K_c$ itself does not change.",
    tags: ["Le Chatelier"],
  },
  {
    id: "eq-18",
    title: "PCl 5(g) ⇌ PCl 3(g) + Cl 2(g), K c=0.040. A rigid vessel initially co…",
    topic: "equilibrium",
    topics: ["equilibrium", "ICE"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "$\\mathrm{PCl_5(g) \\rightleftharpoons PCl_3(g) + Cl_2(g)}$, $K_c=0.040$. A rigid vessel initially contains only $[\\mathrm{PCl_5}]=1.0\\,\\mathrm{M}$. Find $[\\mathrm{Cl_2}]$ at equilibrium in $\\mathrm{mol\\,L^{-1}}$ (three significant figures). If you try the small-$x$ approximation, state whether the 5% check passes.",
    answer: 0.181,
    tolerance: 0.003,
    hints: [
      "ICE: $[\\mathrm{PCl_5}]=1-x$, $[\\mathrm{PCl_3}]=[\\mathrm{Cl_2}]=x$, so $K_c = x^2/(1-x)$.",
      "Small-$x$ gives $x \\approx \\sqrt{K_c} = 0.20$, but $x/1.0 = 20\\%$, which fails the usual 5% rule.",
      "Use the quadratic: $x^2 + K_c x - K_c = 0$ and take the physically meaningful positive root.",
    ],
    solution:
      "$x^2/(1-x)=0.040 \\Rightarrow x^2 + 0.040x - 0.040 = 0$. The positive root is $x = (-0.040 + \\sqrt{0.00160 + 0.16})/2 \\approx 0.181\\,\\mathrm{M}$, so $[\\mathrm{Cl_2}] \\approx 0.181\\,\\mathrm{M}$. The approximation $x \\approx \\sqrt{K_c} = 0.20$ is tempting but $x/C_0 = 20\\%$, so omitting $x$ from the denominator is not justified here.",
    tags: ["ICE", "approximation"],
  },
  {
    id: "eq-19",
    title: "Reaction (1): A ⇌ B, K 1=2. Reaction (2): B ⇌ C, K 2=3. For A ⇌ C, wh…",
    topic: "equilibrium",
    topics: ["equilibrium", "combined"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Reaction (1): $\\mathrm{A \\rightleftharpoons B}$, $K_1=2$. Reaction (2): $\\mathrm{B \\rightleftharpoons C}$, $K_2=3$. For $\\mathrm{A \\rightleftharpoons C}$, what is $K_3$?",
    choices: ["5", "6", "1.5", "0.67"],
    answer: "B",
    hints: ["Adding reactions multiplies their equilibrium constants."],
    solution:
      "$K_3 = K_1 K_2 = 2 \\times 3 = 6$.",
    tags: ["manipulating K"],
  },
  {
    id: "eq-20",
    title: "Which statement about catalysts and equilibrium is correct?",
    topic: "equilibrium",
    topics: ["equilibrium", "conceptual"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "Which statement about catalysts and equilibrium is **correct**?",
    choices: [
      "A catalyst increases $K$ because it speeds up the forward reaction more.",
      "A catalyst increases the yield of product at equilibrium.",
      "A catalyst reduces the time to reach equilibrium but does not change $K$.",
      "A catalyst shifts equilibrium toward products for exothermic reactions.",
    ],
    answer: "C",
    hints: ["Catalysts affect rates equally in forward and reverse directions."],
    solution:
      "Catalysts equalize the rate enhancement for forward and reverse paths, shortening the approach to equilibrium without changing $\\Delta G$ or $K$, and without changing the equilibrium composition.",
    tags: ["conceptual"],
  },
];