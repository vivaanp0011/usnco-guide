import type { Problem } from "@/lib/types";

export const solutionsConcProblems: Problem[] = [
  {
    id: "sc-01",
    topic: "stoichiometry",
    topics: ["stoichiometry", "molarity"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "What is the **molarity** of a solution made by dissolving $5.85\\,\\mathrm{g}$ of $\\mathrm{NaCl}$ ($M=58.5\\,\\mathrm{g\\,mol^{-1}}$) in enough water to make $500.\\,\\mathrm{mL}$ of solution?",
    answer: 0.2,
    tolerance: 0.01,
    hints: ["$M = n / V$ with $V$ in liters."],
    solution:
      "$n = 5.85/58.5 = 0.100\\,\\mathrm{mol}$; $V = 0.500\\,\\mathrm{L}$; $M = 0.100/0.500 = 0.200\\,\\mathrm{M}$.",
    tags: ["molarity"],
    answerUnit: "M",
    requireUnit: false,
  },
  {
    id: "sc-02",
    topic: "stoichiometry",
    topics: ["stoichiometry", "dilution"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "You dilute $25.0\\,\\mathrm{mL}$ of $6.00\\,\\mathrm{M}$ $\\mathrm{HCl}$ to a final volume of $300.\\,\\mathrm{mL}$. What is the final molarity?",
    answer: 0.5,
    tolerance: 0.004,
    hints: ["$M_1 V_1 = M_2 V_2$ when moles of solute are conserved."],
    solution:
      "Dilution keeps the moles of HCl fixed. The volume grows by a factor of 300/25 = 12, so the concentration drops by that factor. The final molarity is 6.00/12 = **0.500 M**.",
    tags: ["dilution"],
    answerUnit: "M",
    requireUnit: false,
  },
  {
    id: "sc-03",
    topic: "stoichiometry",
    topics: ["stoichiometry", "molarity"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which statement about **molarity** is correct?",
    choices: [
      "Molarity is unchanged when solvent evaporates from an open beaker",
      "Molarity is moles of solute per kilogram of solvent",
      "A $1.0\\,\\mathrm{M}$ aqueous solution always has density $1.0\\,\\mathrm{g\\,mL^{-1}}$",
      "Molarity is moles of solute per liter of solution",
    ],
    answer: "D",
    hints: ["Contrast molarity with molality."],
    solution:
      "$M = n/V_{\\mathrm{solution}}$ (L). Molality uses kg solvent. Evaporation changes $V$ and thus $M$; density depends on the solute.",
    tags: ["definitions"],
  },
  {
    id: "sc-04",
    topic: "stoichiometry",
    topics: ["stoichiometry", "stoich-solution"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "How many **milliliters** of $0.500\\,\\mathrm{M}$ $\\mathrm{Ba(OH)_2}$ are required to neutralize $20.0\\,\\mathrm{mL}$ of $0.250\\,\\mathrm{M}$ $\\mathrm{H_2SO_4}$?",
    answer: 10,
    tolerance: 0.08,
    hints: [
      "Balanced: $\\mathrm{H_2SO_4 + Ba(OH)_2 \\rightarrow BaSO_4 + 2H_2O}$ is $1:1$ for full neutralization.",
      "Moles acid $= M_{\\mathrm{acid}} V_{\\mathrm{acid}}$.",
    ],
    solution:
      "$n_{\\mathrm{H_2SO_4}} = 0.250 \\times 0.0200 = 0.00500\\,\\mathrm{mol}$; need $0.00500\\,\\mathrm{mol}\\,\\mathrm{Ba(OH)_2}$; $V = 0.00500/0.500 = 0.0100\\,\\mathrm{L} = 10.0\\,\\mathrm{mL}$.",
    tags: ["titration"],
    answerUnit: "mL",
    requireUnit: false,
  },
  {
    id: "sc-05",
    topic: "stoichiometry",
    topics: ["stoichiometry", "mass-percent"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "A solution is $15.0\\%$ $\\mathrm{NaCl}$ by mass. How many **grams** of $\\mathrm{NaCl}$ are in $250.\\,\\mathrm{g}$ of this solution?",
    answer: 37.5,
    tolerance: 0.3,
    hints: ["Mass solute = (mass percent / 100) $\\times$ mass solution."],
    solution:
      "Each 100 g of the whole solution contains 15.0 g salt. Scale both masses by 2.50 to get 37.5 g salt in 250 g solution. That leaves 212.5 g water if no other solutes are present.",
    tags: ["mass percent"],
    answerUnit: "g",
    requireUnit: false,
  },
  {
    id: "sc-06",
    topic: "stoichiometry",
    topics: ["stoichiometry", "dilution"],
    difficulty: 2,
    examFocus: "foundations",
    type: "mc",
    question:
      "To prepare $1.00\\,\\mathrm{L}$ of $0.100\\,\\mathrm{M}$ solution from a $2.00\\,\\mathrm{M}$ stock, what volume of stock is needed?",
    choices: [
      "$50.0\\,\\mathrm{mL}$",
      "$100\\,\\mathrm{mL}$",
      "$500\\,\\mathrm{mL}$",
      "$800\\,\\mathrm{mL}$",
    ],
    answer: "A",
    hints: [
      "$V_{\\mathrm{stock}} = M_{\\mathrm{final}} V_{\\mathrm{final}} / M_{\\mathrm{stock}}$.",
    ],
    solution:
      "The final solution must contain 0.100 mol of solute. The stock supplies 2.00 mol per liter, so the required amount is 0.100/2.00 = 0.0500 L, or **50.0 mL**. The final volume includes this stock.",
    tags: ["dilution"],
  },
  {
    id: "sc-07",
    topic: "stoichiometry",
    topics: ["stoichiometry", "stoich-solution"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "$50.0\\,\\mathrm{mL}$ of $0.200\\,\\mathrm{M}$ $\\mathrm{AgNO_3}$ is mixed with excess $\\mathrm{NaCl}$. What **mass** of $\\mathrm{AgCl}$ precipitates? ($M_{\\mathrm{AgCl}} \\approx 143\\,\\mathrm{g\\,mol^{-1}}$)",
    answer: 1.43,
    tolerance: 0.05,
    hints: [
      "Moles $\\mathrm{Ag^+}$ from molarity; $1:1$ precipitation $\\mathrm{Ag^+ + Cl^- \\rightarrow AgCl(s)}$.",
    ],
    solution:
      "$n_{\\mathrm{Ag^+}} = 0.200 \\times 0.0500 = 0.0100\\,\\mathrm{mol}$; $m = 0.0100 \\times 143 = 1.43\\,\\mathrm{g}$.",
    tags: ["precipitation"],
    answerUnit: "g",
    requireUnit: false,
  },
  {
    id: "sc-08",
    topic: "stoichiometry",
    topics: ["stoichiometry", "molarity"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "You dissolve $10.0\\,\\mathrm{g}$ of ethanol ($C_2H_5OH$, $M=46.0$) in water to make $100.\\,\\mathrm{mL}$ of solution. Which is closest to the **molarity**?",
    choices: [
      "$0.46\\,\\mathrm{M}$",
      "$1.0\\,\\mathrm{M}$",
      "$2.2\\,\\mathrm{M}$",
      "$4.6\\,\\mathrm{M}$",
    ],
    answer: "C",
    hints: ["$n = 10.0/46.0$; use $V=0.100\\,\\mathrm{L}$ in $M=n/V$."],
    solution:
      "$n \\approx 0.217\\,\\mathrm{mol}$; $M = 0.217/0.100 \\approx 2.17\\,\\mathrm{M}$ → closest to $2.2\\,\\mathrm{M}$.",
    tags: ["molarity"],
  },
];
