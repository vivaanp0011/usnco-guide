import type { Problem } from "@/lib/types";

export const moleMapProblems: Problem[] = [
  {
    id: "mm-01",
    topic: "stoichiometry",
    topics: ["stoichiometry", "moles"],
    difficulty: 1,
    examFocus: "foundations",
    type: "numeric",
    question:
      "How many **moles** of $\\mathrm{CO_2}$ are in $88.0\\,\\mathrm{g}$? ($M_{\\mathrm{CO_2}} \\approx 44.0\\,\\mathrm{g\\,mol^{-1}}$)",
    answer: 2,
    tolerance: 0.01,
    hints: ["$n = m / M$."],
    solution:
      "One mole of CO₂ weighs 44.0 g. Divide 88.0 g by 44.0 g/mol. Grams cancel and leave 2.00 mol.",
    tags: ["mole mass"],
    answerUnit: "mol",
    requireUnit: false,
  },
  {
    id: "mm-02",
    topic: "stoichiometry",
    topics: ["stoichiometry", "molecules"],
    difficulty: 2,
    examFocus: "foundations",
    type: "numeric",
    question:
      "How many water molecules are in 18.9 g of water? Use 18.0 g/mol. Enter the full number in scientific notation, such as 1.23e23.",
    answer: 6.32e23,
    tolerance: 1.2e21,
    hints: ["Find moles, then multiply by $N_A = 6.022\\times10^{23}\\,\\mathrm{mol^{-1}}$."],
    solution:
      "18.9 g ÷ (18.0 g/mol) gives 1.05 mol. Each mole contains 6.022 × 10²³ molecules, giving 6.32 × 10²³ molecules.",
    tags: ["Avogadro"],
    commonWrongApproaches: "Only multiply by three if you want the total number of atoms.",
  },
  {
    id: "mm-03",
    topic: "stoichiometry",
    topics: ["stoichiometry", "reactions"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "For $\\mathrm{2H_2 + O_2 \\rightarrow 2H_2O}$, how many **moles of $\\mathrm{H_2O}$** form from $3.0\\,\\mathrm{mol}$ of $\\mathrm{H_2}$ if $\\mathrm{O_2}$ is in excess?",
    answer: 3.0,
    tolerance: 0.05,
    hints: ["Mole ratio $\\mathrm{H_2} : \\mathrm{H_2O}$ is $2:2$ or $1:1$."],
    solution:
      "With O₂ in excess, H₂ limits the amount of water. Two moles of H₂ produce two of H₂O. Multiplying 3.0 mol by the ratio 2/2 gives **3.0 mol H₂O**. The balanced equation also predicts 1.5 mol O₂ consumed.",
    tags: ["mole ratio"],
    answerUnit: "mol",
    requireUnit: false,
  },
  {
    id: "mm-04",
    topic: "stoichiometry",
    topics: ["stoichiometry", "limiting"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "For $\\mathrm{N_2 + 3H_2 \\rightarrow 2NH_3}$, you mix $1.0\\,\\mathrm{mol}\\,\\mathrm{N_2}$ with $2.0\\,\\mathrm{mol}\\,\\mathrm{H_2}$. Which is the **limiting reactant**?",
    choices: [
      "$\\mathrm{N_2}$",
      "Neither; stoichiometric amounts",
      "$\\mathrm{NH_3}$",
      "$\\mathrm{H_2}$",
    ],
    answer: "D",
    hints: [
      "Need $3\\,\\mathrm{mol}\\,\\mathrm{H_2}$ per $1\\,\\mathrm{mol}\\,\\mathrm{N_2}$; compare required vs. available.",
    ],
    solution:
      "For $1.0\\,\\mathrm{mol}\\,\\mathrm{N_2}$ you need $3.0\\,\\mathrm{mol}\\,\\mathrm{H_2}$, but only $2.0\\,\\mathrm{mol}$ is present. $\\mathrm{H_2}$ limits the yield.",
    tags: ["limiting"],
  },
  {
    id: "mm-05",
    topic: "stoichiometry",
    topics: ["stoichiometry", "mass"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "What **mass** of $\\mathrm{CaCl_2}$ ($M \\approx 111\\,\\mathrm{g\\,mol^{-1}}$) is needed to prepare $0.250\\,\\mathrm{mol}$?",
    answer: 27.8,
    tolerance: 0.08,
    hints: ["$m = n \\times M$."],
    solution:
      "One mole of CaCl₂ has a mass of about 111 g. The sample is a quarter of that amount. Multiplying 0.250 mol by 111 g/mol cancels mol, giving 27.75 g, or **27.8 g** to three significant figures.",
    tags: ["mass mole"],
    answerUnit: "g",
    requireUnit: false,
  },
  {
    id: "mm-06",
    topic: "stoichiometry",
    topics: ["stoichiometry", "yield"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "Theoretical yield of $\\mathrm{AgCl}$ is $0.80\\,\\mathrm{g}$; actual isolated mass is $0.68\\,\\mathrm{g}$. What is the **percent yield** (nearest whole percent)?",
    answer: 85,
    tolerance: 0.49,
    hints: ["$\\%\\,\\mathrm{yield} = (\\mathrm{actual}/\\mathrm{theoretical})\\times100\\%$."],
    solution:
      "Compare the recovered mass to the mass you could have made. The ratio 0.68/0.80 = 0.85 corresponds to 85%. The 0.12 g shortfall is 15% of the theoretical yield.",
    tags: ["percent yield"],
    answerUnit: "%",
    requireUnit: false,
  },
  {
    id: "mm-07",
    topic: "stoichiometry",
    topics: ["stoichiometry", "empirical"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A compound is $40.0\\%$ C, $6.7\\%$ H, and $53.3\\%$ O by mass. What is the **empirical formula**?",
    choices: [
      "$\\mathrm{CH_2O}$",
      "$\\mathrm{C_2H_4O_2}$",
      "$\\mathrm{CH_4O}$",
      "$\\mathrm{C_2H_2O}$",
    ],
    answer: "A",
    hints: ["Divide each percent by atomic mass, then divide all mole amounts by the smallest."],
    solution:
      "Take a 100 g sample so the percentages become grams. Divide each mass by its own molar mass to obtain 3.33 mol C, 6.7 mol H and 3.33 mol O.\n\nDividing all three by 3.33 gives a ratio close to 1 : 2 : 1, so the empirical formula is **CH₂O**.",
    tags: ["empirical"],
    commonWrongApproaches:
      "C₂H₄O₂ fits the mass percentages, but its subscripts are not the smallest whole-number ratio.",
  },
  {
    id: "mm-08",
    topic: "stoichiometry",
    topics: ["stoichiometry", "combustion"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "Propane burns completely in excess oxygen. C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. What volume of CO₂, in liters, comes from 11.0 g of propane (44.0 g/mol) at 0 °C and 1 atm? Use a molar volume of 22.4 L/mol.",
    answer: 16.8,
    tolerance: 0.1,
    hints: [
      "Moles propane → moles $\\mathrm{CO_2}$ via $1:3$, then multiply by $22.4\\,\\mathrm{L\\,mol^{-1}}$.",
    ],
    solution:
      "$n_{\\mathrm{C_3H_8}} = 11.0/44.0 = 0.250\\,\\mathrm{mol}$; $n_{\\mathrm{CO_2}} = 0.750\\,\\mathrm{mol}$; $V = 0.750 \\times 22.4 = 16.8\\,\\mathrm{L}$.",
    tags: ["gas stoich"],
    answerUnit: "L",
    requireUnit: false,
  },
];
