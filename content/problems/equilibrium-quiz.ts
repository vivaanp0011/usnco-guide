import type { Problem } from "@/lib/types";

/** Short equilibrium mastery quiz (subset of original items). */
export const equilibriumQuizQuestions: Problem[] = [
  {
    id: "eq-quiz-1",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "At equilibrium, which microscopic statement is correct?",
    choices: [
      "All reactions have stopped.",
      "Forward and reverse rates are equal.",
      "Concentrations of all species must be equal.",
      "The value of $Q$ is always exactly 1.",
    ],
    answer: "B",
    hints: ["Dynamic equilibrium is about rates, not equal concentrations."],
    solution: "Forward and reverse rates match; concentrations stay constant (not necessarily equal).",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-2",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{CO(g) + Cl_2(g) \\rightleftharpoons COCl_2(g)}$, $K_c=4.0$ at a set $T$. If $[\\mathrm{CO}]=[\\mathrm{Cl_2}]=[\\mathrm{COCl_2}]=0.10\\,\\mathrm{M}$, find $Q_c$.",
    answer: 10,
    tolerance: 0.5,
    hints: ["$Q_c = [\\mathrm{COCl_2}]/([\\mathrm{CO}][\\mathrm{Cl_2}])$."],
    solution: "$Q_c = 0.10/(0.10\\times 0.10) = 10$. Since $Q>K$, shift left.",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-3",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Combining two equilibria by **adding** their equations combines their constants by:",
    choices: [
      "Adding the $K$ values",
      "Multiplying the $K$ values",
      "Taking reciprocals",
      "Squaring each $K$",
    ],
    answer: "B",
    hints: ["Mass-action expressions multiply when reactions add."],
    solution: "$K_{\\mathrm{total}} = K_1 K_2$ when equations are summed (same temperature).",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-4",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "$\\mathrm{N_2(g) + O_2(g) \\rightleftharpoons 2NO(g)}$, $K_p=4.0\\times 10^{-4}$ at $2000\\,\\mathrm{K}$. In a $1.0\\,\\mathrm{L}$ flask, $0.10\\,\\mathrm{mol}$ each of $\\mathrm{N_2}$ and $\\mathrm{O_2}$ are heated (no initial $\\mathrm{NO}$). At equilibrium $[\\mathrm{NO}]$ is very small. Use ICE with $x$ as change in $[\\mathrm{N_2}]$. Find $[\\mathrm{NO}]$ in $\\mathrm{M}$ to two sig figs (exact quadratic).",
    answer: 0.002,
    tolerance: 0.0005,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "$K_c = K_p$ when $\\Delta n=0$.",
      "$K_c = (2x)^2/((0.10-x)^2)$.",
    ],
    solution:
      "$4\\times 10^{-4} = 4x^2/(0.10-x)^2 \\Rightarrow 0.02 = 2x/(0.10-x) \\Rightarrow x = 0.00098\\,\\mathrm{M}$, $[\\mathrm{NO}]=2x=0.00196 \\approx 0.0020\\,\\mathrm{M}$.",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-5",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Adding an inert gas at **constant volume** to a gaseous equilibrium mixture at fixed $T$ generally:",
    choices: [
      "Changes $K_p$",
      "Shifts toward more moles of gas",
      "Does not change partial pressures of reactants or products",
      "Always increases product yield",
    ],
    answer: "C",
    hints: ["Partial pressures depend on moles and volume; inert gas at fixed $V$ does not change reactant $P_i$."],
    solution:
      "At constant $V$ and $T$, partial pressures of each reacting species are unchanged; $Q$ and $K$ unchanged ⇒ no shift.",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-6",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For an endothermic reaction at equilibrium, increasing temperature will:",
    choices: [
      "Increase $K$",
      "Decrease $K$",
      "Leave $K$ unchanged",
      "Always decrease $[\\mathrm{products}]$",
    ],
    answer: "A",
    hints: ["Heat is effectively a reactant for endothermic reactions."],
    solution: "Higher $T$ favors products for endothermic processes, increasing $K$.",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-7",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "The decomposition $\\mathrm{NH_4HS(s) \\rightleftharpoons NH_3(g) + H_2S(g)}$ has $K_p = 0.090$ at $25^\\circ\\mathrm{C}$. In a closed flask, solid is present with equilibrium partial pressures in atm. Find $P_{\\mathrm{NH_3}}$.",
    answer: 0.3,
    tolerance: 0.02,
    answerUnit: "atm",
    requireUnit: false,
    hints: [
      "$K_p = P_{\\mathrm{NH_3}} P_{\\mathrm{H_2S}}$; stoichiometry gives equal partial pressures.",
    ],
    solution:
      "Let $P$ be each gas: $K_p = P^2 = 0.090$, $P = 0.30\\,\\mathrm{atm}$.",
    tags: ["quiz"],
  },
  {
    id: "eq-quiz-8",
    topic: "equilibrium",
    topics: ["equilibrium", "quiz"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "When is it appropriate to drop '$+x$' or '$-x$' terms in an ICE denominator (5% rule)?",
    choices: [
      "Whenever $K \\ll 1$",
      "When the percent change in concentration from $x$ is at most about 5%",
      "Whenever the reaction is exothermic",
      "Never; approximations are not allowed on USNCO",
    ],
    answer: "B",
    hints: ["Compare $x$ to the initial concentration used in that term."],
    solution:
      "The small-change approximation is justified when $x/C_0 \\lesssim 0.05$ for the affected species; always verify afterward.",
    tags: ["quiz"],
  },
];