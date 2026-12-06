import type { Problem } from "@/lib/types";

export const moleMapProblems: Problem[] = [
  {
    id: "mm-01",
    title: "How many moles of CO 2 are in 88.0 , g? (M CO 2 ≈ 44.0 , g ,mol -1)",
    topic: "stoichiometry",
    topics: ["stoichiometry", "moles"],
    difficulty: 1,
    examFocus: "foundations",
    type: "numeric",
    question:
      "How many **moles** of $\\mathrm{CO_2}$ are in $88.0\\,\\mathrm{g}$? ($M_{\\mathrm{CO_2}} \\approx 44.0\\,\\mathrm{g\\,mol^{-1}}$)",
    answer: 2,
    tolerance: 0.05,
    hints: ["$n = m / M$."],
    solution: "$n = 88.0/44.0 = 2.00\\,\\mathrm{mol}$.",
    tags: ["mole mass"],
  },
  {
    id: "mm-02",
    title: "How many molecules of H 2O are in 9.00 , g of water? Report in scient…",
    topic: "stoichiometry",
    topics: ["stoichiometry", "molecules"],
    difficulty: 2,
    examFocus: "foundations",
    type: "numeric",
    question:
      "How many **molecules** of $\\mathrm{H_2O}$ are in $9.00\\,\\mathrm{g}$ of water? Report in scientific notation as $n \\times 10^{23}$ (one decimal on $n$).",
    answer: 3.0e23,
    tolerance: 0.2e23,
    hints: [
      "Find moles, then multiply by $N_A = 6.022\\times10^{23}\\,\\mathrm{mol^{-1}}$.",
    ],
    solution:
      "$n = 9.00/18.0 = 0.500\\,\\mathrm{mol}$; molecules $= 0.500 \\times 6.022\\times10^{23} = 3.01\\times10^{23}$.",
    tags: ["Avogadro"],
  },
  {
    id: "mm-03",
    title: "For 2H 2 + O 2 rightarrow 2H 2O, how many moles of H 2O form from 3.0…",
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
    solution: "$3.0\\,\\mathrm{mol}\\,\\mathrm{H_2}$ yields $3.0\\,\\mathrm{mol}\\,\\mathrm{H_2O}$.",
    tags: ["mole ratio"],
  },
  {
    id: "mm-04",
    title: "For N 2 + 3H 2 rightarrow 2NH 3, you mix 1.0 , mol , N 2 with 2.0 , m…",
    topic: "stoichiometry",
    topics: ["stoichiometry", "limiting"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "For $\\mathrm{N_2 + 3H_2 \\rightarrow 2NH_3}$, you mix $1.0\\,\\mathrm{mol}\\,\\mathrm{N_2}$ with $2.0\\,\\mathrm{mol}\\,\\mathrm{H_2}$. Which is the **limiting reactant**?",
    choices: [
      "$\\mathrm{N_2}$",
      "$\\mathrm{H_2}$",
      "$\\mathrm{NH_3}$",
      "Neither; stoichiometric amounts",
    ],
    answer: "B",
    hints: [
      "Need $3\\,\\mathrm{mol}\\,\\mathrm{H_2}$ per $1\\,\\mathrm{mol}\\,\\mathrm{N_2}$; compare required vs. available.",
    ],
    solution:
      "For $1.0\\,\\mathrm{mol}\\,\\mathrm{N_2}$ you need $3.0\\,\\mathrm{mol}\\,\\mathrm{H_2}$, but only $2.0\\,\\mathrm{mol}$ is present. $\\mathrm{H_2}$ limits the yield.",
    tags: ["limiting"],
  },
  {
    id: "mm-05",
    title: "What mass of CaCl 2 (M ≈ 111 , g ,mol -1) is needed to prepare 0.250 …",
    topic: "stoichiometry",
    topics: ["stoichiometry", "mass"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "What **mass** of $\\mathrm{CaCl_2}$ ($M \\approx 111\\,\\mathrm{g\\,mol^{-1}}$) is needed to prepare $0.250\\,\\mathrm{mol}$?",
    answer: 27.8,
    tolerance: 0.3,
    hints: ["$m = n \\times M$."],
    solution: "$m = 0.250 \\times 111 = 27.75 \\approx 27.8\\,\\mathrm{g}$.",
    tags: ["mass mole"],
  },
  {
    id: "mm-06",
    title: "Theoretical yield of AgCl is 0.80 , g; actual isolated mass is 0.68 ,…",
    topic: "stoichiometry",
    topics: ["stoichiometry", "yield"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "Theoretical yield of $\\mathrm{AgCl}$ is $0.80\\,\\mathrm{g}$; actual isolated mass is $0.68\\,\\mathrm{g}$. What is the **percent yield** (nearest whole percent)?",
    answer: 85,
    tolerance: 1,
    hints: [
      "$\\%\\,\\mathrm{yield} = (\\mathrm{actual}/\\mathrm{theoretical})\\times100\\%$.",
    ],
    solution: "$(0.68/0.80)\\times100\\% = 85\\%$.",
    tags: ["percent yield"],
  },
  {
    id: "mm-07",
    title: "A compound is 40.0 % C, 6.7 % H, and 53.3 % O by mass. What is the em…",
    topic: "stoichiometry",
    topics: ["stoichiometry", "empirical"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A compound is $40.0\\%$ C, $6.7\\%$ H, and $53.3\\%$ O by mass. What is the **empirical formula**?",
    choices: ["$\\mathrm{CH_2O}$", "$\\mathrm{C_2H_4O_2}$", "$\\mathrm{CH_4O}$", "$\\mathrm{C_2H_2O}$"],
    answer: "A",
    hints: [
      "Divide each percent by atomic mass, then divide all mole amounts by the smallest.",
    ],
    solution:
      "C: $40/12=3.33$; H: $6.7/1=6.7$; O: $53.3/16=3.33$. Ratio $\\approx 1:2:1$ → $\\mathrm{CH_2O}$.",
    tags: ["empirical"],
  },
  {
    id: "mm-08",
    title: "Combustion: C 3H 8 + 5O 2 rightarrow 3CO 2 + 4H 2O. How many liters o…",
    topic: "stoichiometry",
    topics: ["stoichiometry", "combustion"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "Combustion: $\\mathrm{C_3H_8 + 5O_2 \\rightarrow 3CO_2 + 4H_2O}$. How many **liters of $\\mathrm{CO_2}$** at STP form from $11.0\\,\\mathrm{g}$ propane ($M_{\\mathrm{C_3H_8}}=44.0\\,\\mathrm{g\\,mol^{-1}}$)? ($1\\,\\mathrm{mol}$ gas at STP $\\approx 22.4\\,\\mathrm{L}$)",
    answer: 16.8,
    tolerance: 0.5,
    hints: [
      "Moles propane → moles $\\mathrm{CO_2}$ via $1:3$, then multiply by $22.4\\,\\mathrm{L\\,mol^{-1}}$.",
    ],
    solution:
      "$n_{\\mathrm{C_3H_8}} = 11.0/44.0 = 0.250\\,\\mathrm{mol}$; $n_{\\mathrm{CO_2}} = 0.750\\,\\mathrm{mol}$; $V = 0.750 \\times 22.4 = 16.8\\,\\mathrm{L}$.",
    tags: ["gas stoich"],
  },
];