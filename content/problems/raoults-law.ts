import type { Problem } from "@/lib/types";

export const raoultsLawProblems: Problem[] = [
  {
    id: "rao-01",
    topic: "stoichiometry",
    topics: [
      "stoichiometry",
      "raoults-law"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question: "At 25 °C pure benzene has a vapor pressure of 95.1 torr and pure toluene 28.4 torr. What mole fraction of benzene in the liquid gives a total vapor pressure of 60.0 torr? Assume an ideal solution.",
    tolerance: 0.003,
    answer: 0.474,
    hints: [
      "Write the total pressure in terms of one mole fraction, x."
    ],
    solution: "60.0 = 95.1x + 28.4(1 − x). This gives x = 31.6/66.7 = 0.474."
  },
  {
    id: "rao-02",
    topic: "stoichiometry",
    topics: [
      "stoichiometry",
      "raoults-law"
    ],
    difficulty: 4,
    examFocus: "both",
    type: "numeric",
    question: "Dissolving 12.2 g of a nonvolatile nonelectrolyte in 100.0 g of benzene (78.11 g/mol) lowers the vapor pressure from 95.1 to 88.3 torr. Find the molar mass of the solute in g/mol.",
    tolerance: 1.5,
    answerUnit: "g/mol",
    "requireUnit": false,
    answer: 124,
    hints: [
      "The ratio of pressures is the mole fraction of benzene.",
      "Solve n/(n + n of solute) for the moles of solute."
    ],
    solution: "The mole fraction of benzene is 88.3/95.1 = 0.9285. There are 1.280 mol of benzene, so the solute is 1.280 × 0.0715/0.9285 = 0.0986 mol. The molar mass is 12.2/0.0986 = 124 g/mol."
  },
  {
    id: "rao-03",
    topic: "stoichiometry",
    topics: [
      "stoichiometry",
      "raoults-law"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question: "An equimolar ideal liquid mixture contains A (pure vapor pressure 200 torr) and B (pure vapor pressure 50 torr). What is the mole fraction of A in the vapor?",
    choices: [
      "0.20",
      "0.50",
      "0.80",
      "0.67"
    ],
    answer: "C",
    hints: [
      "Find each partial pressure first."
    ],
    solution: "The partial pressures are 100 and 25 torr. The vapor fraction of A is 100/125 = 0.80."
  },
  {
    id: "rao-04",
    topic: "stoichiometry",
    topics: [
      "stoichiometry",
      "raoults-law"
    ],
    difficulty: 4,
    examFocus: "both",
    type: "mc",
    question: "Which aqueous solution has the lowest vapor pressure at 25 °C? Assume complete dissociation and ideal behavior.",
    choices: [
      "0.10 m glucose",
      "0.080 m NaCl",
      "0.060 m CaCl₂",
      "0.040 m AlCl₃"
    ],
    answer: "C",
    hints: [
      "Count particles per formula unit."
    ],
    solution: "The particle molalities are 0.10, 0.16, 0.18 and 0.16. CaCl₂ supplies the most particles."
  },
  {
    id: "rao-05",
    topic: "stoichiometry",
    topics: [
      "stoichiometry",
      "raoults-law"
    ],
    difficulty: 4,
    examFocus: "both",
    type: "numeric",
    question: "The vapor above an ideal benzene and toluene mixture at 25 °C is 0.500 mole fraction benzene. The pure vapor pressures are 95.1 and 28.4 torr. What is the mole fraction of benzene in the liquid?",
    tolerance: 0.002,
    answer: 0.23,
    hints: [
      "Equal vapor fractions mean equal partial pressures."
    ],
    solution: "Set 95.1x = 28.4(1 − x). Then x = 28.4/123.5 = 0.230. The liquid holds far less benzene than the vapor."
  }
];
