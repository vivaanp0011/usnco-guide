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
    tolerance: 0.0015,
    hints: ["Use $n = PV/(RT)$ with consistent units."],
    solution:
      "In liters and atmospheres, $n=PV/(RT)=(1.00)(4.00)/[(0.08206)(298)]=0.164$ mol. At room temperature, one mole would fill about 24.5 L, so this is roughly one sixth of a mole.",
    tags: ["PV=nRT"],
    answerUnit: "mol",
    requireUnit: false,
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
    solution:
      "Rearrange PV = nRT to isolate P. With the volume already in liters and temperature in kelvin, P = (0.200 × 0.08206 × 400)/2.00 = **3.28 atm**. In a vessel twice as large this pressure would be halved.",
    tags: ["PV=nRT"],
    answerUnit: "atm",
    requireUnit: false,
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
    solution:
      "The given molar volume is for one mole of gas particles at these conditions. Half a mole of O₂ occupies half that volume, 0.500 × 22.4 = **11.2 L**. The two atoms per oxygen molecule do not introduce a factor of two.",
    tags: ["STP"],
    answerUnit: "L",
    requireUnit: false,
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
    hints: [
      "Mole fraction $X_{\\mathrm{N_2}} = n_{\\mathrm{N_2}}/n_{\\mathrm{tot}}$; $P_i = X_i P_{\\mathrm{tot}}$.",
    ],
    solution:
      "Both gases experience the same volume and temperature, so each gas contributes pressure in proportion to its amount. The N₂ fraction is 0.20/(0.20 + 0.30) = 0.40. Its pressure is 0.40 × 1.0 = **0.40 atm**. The remaining 0.60 atm belongs to O₂.",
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
      "A 0.100 mol ideal gas sample expands at a constant 300 K from 2.00 L to 6.00 L. Find its final pressure in atm. Use R = 0.08206 L·atm/(mol·K).",
    answer: 0.41,
    tolerance: 0.004,
    hints: ["At fixed $n$ and $T$, $P \\propto 1/V$."],
    solution:
      "At fixed amount and temperature, tripling the volume leaves one third of the original pressure. Use the final volume directly in P = nRT/V to obtain 0.100 × 0.08206 × 300/6.00 = **0.410 atm**.",
    tags: ["Boyles"],
    answerUnit: "atm",
    requireUnit: false,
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
      "At equal temperature the mean translational kinetic energy is the same for each ideal gas. Because that energy is proportional to mass times mean square speed, the smallest mass gives the greatest root-mean-square speed. Helium is the lightest option.",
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
      "Calcium carbonate decomposes completely according to CaCO₃(s) → CaO(s) + CO₂(g). What mass of CaCO₃ (100. g/mol) produces 2.24 L of CO₂ at 0 °C and 1 atm? Use 22.4 L/mol.",
    answer: 10,
    tolerance: 0.06,
    hints: [
      "$2.24\\,\\mathrm{L}$ at STP is $0.100\\,\\mathrm{mol}$ $\\mathrm{CO_2}$; 1:1 with $\\mathrm{CaCO_3}$.",
    ],
    solution:
      "$n_{\\mathrm{CO_2}} = 2.24/22.4 = 0.100\\,\\mathrm{mol}$ → $0.100\\,\\mathrm{mol}$ $\\mathrm{CaCO_3}$ → $10.\\,\\mathrm{g}$.",
    tags: ["stoichiometry"],
    answerUnit: "g",
    requireUnit: false,
  },
  {
    id: "ig-08",
    topic: "states",
    topics: ["states", "ideal-gas"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Near condensation, a sample of ammonia vapor has PV/(nRT) below 1. Which neglected effect best explains the sign of this deviation?",
    choices: [
      "Thermal energy disappearing at the boiling point",
      "The finite volume of each NH₃ molecule alone",
      "Loss of energy in perfectly elastic collisions",
      "Attractive forces between NH₃ molecules",
    ],
    answer: "D",
    hints: [
      "If the ratio is below one, is pressure above or below the ideal value at the same n, V and T?",
    ],
    solution:
      "Attractions, including hydrogen bonds in NH₃, pull molecules toward the bulk and reduce the pressure. Excluded volume by itself would drive the pressure above the ideal prediction.",
    tags: ["model"],
  },
];
