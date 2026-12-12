import type { Problem } from "@/lib/types";

export const solubilityKspProblems: Problem[] = [
  {
    id: "ksp-01",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For $\\mathrm{AgCl(s) \\rightleftharpoons Ag^+(aq) + Cl^-(aq)}$, the solubility product is:",
    choices: [
      "$K_{sp} = [\\mathrm{Ag^+}][\\mathrm{Cl^-}]$",
      "$K_{sp} = [\\mathrm{AgCl}]$",
      "$K_{sp} = [\\mathrm{Ag^+}]/[\\mathrm{Cl^-}]$",
      "$K_{sp} = [\\mathrm{Ag^+}]^2[\\mathrm{Cl^-}]$",
    ],
    answer: "A",
    hints: ["Pure solid omitted; stoichiometric product of ion concentrations."],
    solution:
      "One formula unit of AgCl yields one Ag⁺ and one Cl⁻. The activity of the pure solid is constant, so the concentration expression is Ksp = [Ag⁺][Cl⁻]. Neither ion needs an exponent greater than one.",
    tags: ["expression"],
  },
  {
    id: "ksp-02",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "$K_{sp}(\\mathrm{PbI_2}) = 1.4\\times10^{-8}$ at $25^\\circ\\mathrm{C}$. Molar solubility $s$ in pure water ($K_{sp}=4s^3$). Report $s$ in $\\mathrm{mol\\,L^{-1}}$.",
    answer: 0.0015183,
    tolerance: 0.000021,
    hints: ["$K_{sp} = 4s^3$ for $\\mathrm{PbI_2}$."],
    solution:
      "One mole of PbI₂ gives one mole of Pb²⁺ and two of I⁻. Thus s(2s)² = 4s³ = 1.4 × 10⁻⁸. The cube root of 3.5 × 10⁻⁹ is 0.00152 M.",
    tags: ["solubility"],
    answerUnit: "M",
    requireUnit: false,
  },
  {
    id: "ksp-03",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "Ignore complex formation and nonideal activity effects. How does dissolving a little solid NaCl in water change the molar solubility of AgCl at fixed temperature?",
    choices: [
      "Increase solubility of $\\mathrm{AgCl}$",
      "Increase $K_{sp}$",
      "Have no effect on $K_{sp}$ or solubility",
      "Decrease solubility (common ion)",
    ],
    answer: "D",
    hints: ["$K_{sp}$ is constant at fixed $T$; solubility can still change."],
    solution:
      "More chloride raises the ion product at the old silver concentration. Some AgCl precipitates until the free silver concentration is lower and the product equals the same Ksp.",
    tags: ["common ion"],
  },
  {
    id: "ksp-04",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "CaF₂ has Ksp = 3.9 × 10⁻¹¹. Compute its molar solubility in pure water in mol/L. Ignore acid–base reactions.",
    answer: 0.0002136,
    tolerance: 0.000004,
    hints: ["$K_{sp} = 4s^3$."],
    solution:
      "With molar solubility s, [Ca²⁺] = s and [F⁻] = 2s. Solve 4s³ = 3.9 × 10⁻¹¹ to obtain s = 2.14 × 10⁻⁴ M.",
    tags: ["calculation"],
    answerUnit: "M",
    requireUnit: false,
  },
  {
    id: "ksp-05",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question: "Which condition makes precipitation thermodynamically favorable?",
    choices: [
      "Qsp is less than Ksp.",
      "Qsp equals Ksp.",
      "Qsp is greater than Ksp.",
      "The molar solubility exceeds Ksp.",
    ],
    answer: "C",
    hints: ["Same logic as $Q$ vs $K$ for gas equilibria."],
    solution:
      "For the dissolution reaction, Qsp above Ksp favors the reverse direction. Removing ions as solid lowers Qsp. At equilibrium with solid still present the ion product equals Ksp.",
    tags: ["Qsp"],
  },
  {
    id: "ksp-06",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "What is the maximum free Ag⁺ concentration in 0.010 M NaCl at equilibrium with AgCl(s)? Use Ksp = 1.8 × 10⁻¹⁰ and assume negligible complex formation. Give mol/L.",
    answer: 1.8e-8,
    tolerance: 3e-10,
    hints: ["$[\\mathrm{Cl^-}] \\approx 0.010 + s \\approx 0.010$."],
    solution:
      "The NaCl already supplies 0.010 M chloride. At saturation [Ag⁺][Cl⁻] = Ksp, so [Ag⁺] ≈ (1.8 × 10⁻¹⁰)/0.010 = **1.8 × 10⁻⁸ M**. The additional chloride from AgCl is only 1.8 × 10⁻⁸ M, which justifies ignoring it in the denominator.",
    tags: ["common ion numeric"],
    answerUnit: "M",
    requireUnit: false,
    commonWrongApproaches:
      "Taking the square root of Ksp assumes the two ion concentrations are equal. The added NaCl breaks that equality.",
  },
  {
    id: "ksp-07",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Which hypothetical salt has the greatest molar solubility in pure water? Assume complete dissociation of the dissolved fraction and no other reactions.",
    choices: [
      "AB, Ksp = 1.8 × 10⁻¹⁰",
      "CD₂, Ksp = 4.0 × 10⁻¹²",
      "EF, Ksp = 1.0 × 10⁻¹⁰",
      "GH₂, Ksp = 4.0 × 10⁻¹⁵",
    ],
    answer: "B",
    hints: [
      "You can directly compare constants only when stoichiometry matches.",
      "For a 1:1 salt take the square root. For a 1:2 salt divide by four and take the cube root.",
    ],
    solution:
      "The 1:1 salts have solubilities 1.34 × 10⁻⁵ and 1.00 × 10⁻⁵ M. For the 1:2 salts, 4s³ = Ksp gives 1.00 × 10⁻⁴ M for CD₂ and 1.00 × 10⁻⁵ M for GH₂. CD₂ is the most soluble even though AB has a larger Ksp.",
    tags: ["comparison"],
  },
  {
    id: "ksp-08",
    topic: "acids",
    topics: ["acids", "Ksp"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A solution is 0.010 M in Ag⁺ and 0.010 M in Pb²⁺. Free [Cl⁻] rises slowly from zero. Use Ksp(AgCl) = 1.8 × 10⁻¹⁰ and Ksp(PbCl₂) = 1.6 × 10⁻⁵. Ignore complexes and dilution. Which salt reaches saturation first?",
    choices: [
      "PbCl₂ at 1.6 × 10⁻³ M Cl⁻",
      "PbCl₂ at 4.0 × 10⁻² M Cl⁻",
      "AgCl at 1.3 × 10⁻⁵ M Cl⁻",
      "AgCl at 1.8 × 10⁻⁸ M Cl⁻",
    ],
    answer: "D",
    hints: [
      "At the first trace of a solid, approximate its cation concentration by the starting value.",
      "PbCl₂ contributes two chlorides per unit. Its expression contains [Cl⁻]².",
    ],
    solution:
      "For AgCl the threshold is 1.8 × 10⁻¹⁰/0.010 = 1.8 × 10⁻⁸ M chloride. For PbCl₂ take the square root of 1.6 × 10⁻⁵/0.010, giving 0.040 M. Silver chloride reaches saturation at a much smaller chloride concentration.",
    tags: ["selective precipitation"],
  },
];
