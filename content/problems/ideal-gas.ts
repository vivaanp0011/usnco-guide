import type { Problem } from "@/lib/types";

export const idealGasProblems: Problem[] = [
  {
    id: "ig-01",
    topic: "states",
    topics: ["states", "ideal-gas"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "An ideal gas sample at $298\\,\\mathrm{K}$ and $1.00\\,\\mathrm{atm}$ occupies $4.00\\,\\mathrm{L}$. How many **moles** of gas are present? Use $R = 0.08206\\,\\mathrm{L\\,atm\\,mol^{-1}\\,K^{-1}}$.",
    answer: 0.164,
    tolerance: 0.005,
    hints: ["Use $n = PV/(RT)$ with consistent units."],
    solution:
      "$n = (1.00)(4.00)/(0.08206)(298) \\approx 0.164\\,\\mathrm{mol}$.",
    tags: ["PV=nRT"],
  },
  {
    id: "ig-02",
    topic: "states",
    topics: ["states", "ideal-gas"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "A rigid $2.00\\,\\mathrm{L}$ vessel holds $0.200\\,\\mathrm{mol}$ of an ideal gas at $400\\,\\mathrm{K}$. Find the pressure in **atm** ($R = 0.08206$).",
    answer: 3.28,
    tolerance: 0.05,
    hints: ["$P = nRT/V$."],
    solution: "$P = (0.200)(0.08206)(400)/2.00 = 3.28\\,\\mathrm{atm}$.",
    tags: ["PV=nRT"],
  },
  {
    id: "ig-03",
    topic: "states",
    topics: ["states", "stoichiometry"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "At STP ($0\\,\\mathrm{°C}$, $1\\,\\mathrm{atm}$), what volume in **L** will $0.500\\,\\mathrm{mol}$ of $\\mathrm{O_2}$ occupy? Use molar volume $22.4\\,\\mathrm{L\\,mol^{-1}}$ at STP.",
    answer: 11.2,
    tolerance: 0.1,
    hints: ["$V = n \\times 22.4\\,\\mathrm{L\\,mol^{-1}}$ at STP for an ideal gas."],
    solution: "$V = 0.500 \\times 22.4 = 11.2\\,\\mathrm{L}$.",
    tags: ["STP"],
  },
  {
    id: "ig-04",
    topic: "states",
    topics: ["states", "mixtures"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A mixture contains $0.20\\,\\mathrm{mol}$ $\\mathrm{N_2}$ and $0.30\\,\\mathrm{mol}$ $\\mathrm{O_2}$ at $1.0\\,\\mathrm{atm}$ total in a $10.0\\,\\mathrm{L}$ flask at equilibrium. What is $P_{\\mathrm{N_2}}$?",
    choices: [
      "$0.20\\,\\mathrm{atm}$",
      "$0.40\\,\\mathrm{atm}$",
      "$0.50\\,\\mathrm{atm}$",
      "$0.60\\,\\mathrm{atm}$",
    ],
    answer: "B",
    hints: ["Mole fraction $X_{\\mathrm{N_2}} = n_{\\mathrm{N_2}}/n_{\\mathrm{tot}}$; $P_i = X_i P_{\\mathrm{tot}}$."],
    solution:
      "$X_{\\mathrm{N_2}} = 0.20/0.50 = 0.40$; $P_{\\mathrm{N_2}} = 0.40(1.0) = 0.40\\,\\mathrm{atm}$.",
    tags: ["Dalton"],
  },
  {
    id: "ig-05",
    topic: "states",
    topics: ["states", "ideal-gas"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "Gas is expanded **isothermally** at $300\\,\\mathrm{K}$ from $2.00\\,\\mathrm{L}$ to $6.00\\,\\mathrm{L}$ with $n = 0.100\\,\\mathrm{mol}$ ideal. Final pressure in **atm** ($R = 0.08206$)?",
    answer: 0.41,
    tolerance: 0.02,
    hints: ["At fixed $n$ and $T$, $P \\propto 1/V$."],
    solution:
      "$P_1 = nRT/V_1 = 1.23\\,\\mathrm{atm}$; $P_2 = P_1 V_1/V_2 = 1.23(2/6) \\approx 0.41\\,\\mathrm{atm}$.",
    tags: ["Boyles"],
  },
  {
    id: "ig-06",
    topic: "states",
    topics: ["states", "kinetic"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "At the same temperature, which gas has the **greatest** root-mean-square molecular speed?",
    choices: ["He", "$\\mathrm{N_2}$", "$\\mathrm{CO_2}$", "$\\mathrm{SF_6}$"],
    answer: "A",
    hints: ["$u_{\\mathrm{rms}} \\propto 1/\\sqrt{M}$ at fixed $T$."],
    solution:
      "Lighter molecules move faster on average: helium has the smallest molar mass in the list.",
    commonWrongApproaches: "Choosing the heaviest gas because it 'carries more momentum per mole.'",
    tags: ["kinetic"],
  },
  {
    id: "ig-07",
    topic: "states",
    topics: ["states", "stoichiometry"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "$\\mathrm{CaCO_3(s) \\rightarrow CaO(s) + CO_2(g)}$. What mass in **g** of $\\mathrm{CaCO_3}$ ($M \\approx 100.\\,\\mathrm{g\\,mol^{-1}}$) is needed to produce $2.24\\,\\mathrm{L}$ of $\\mathrm{CO_2}$ at STP?",
    answer: 10,
    tolerance: 0.5,
    hints: ["$2.24\\,\\mathrm{L}$ at STP is $0.100\\,\\mathrm{mol}$ $\\mathrm{CO_2}$; 1:1 with $\\mathrm{CaCO_3}$."],
    solution:
      "$n_{\\mathrm{CO_2}} = 2.24/22.4 = 0.100\\,\\mathrm{mol}$ → $0.100\\,\\mathrm{mol}$ $\\mathrm{CaCO_3}$ → $10.\\,\\mathrm{g}$.",
    tags: ["stoichiometry"],
  },
  {
    id: "ig-08",
    topic: "states",
    topics: ["states", "ideal-gas"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Which assumption of the ideal gas model is **most** seriously violated for $\\mathrm{NH_3}$ near its boiling point at moderate pressure?",
    choices: [
      "Gas molecules have negligible volume",
      "Collisions are perfectly elastic",
      "Temperature is well defined",
      "The gas obeys Avogadro's law",
    ],
    answer: "A",
    hints: ["Near condensation, intermolecular attractions and molecular volume matter."],
    solution:
      "Strong hydrogen bonding makes attractive forces significant; the ideal model assumes negligible molecular volume and no intermolecular forces.",
    tags: ["model"],
  },
];