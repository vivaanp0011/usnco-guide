import type { Problem } from "@/lib/types";

export const effusionProblems: Problem[] = [
  {
    id: "eff-01",
    topic: "states",
    topics: [
      "states",
      "effusion"
    ],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question: "At one temperature, what is the ratio of the root-mean-square speed of He to that of SO₂?",
    tolerance: 0.02,
    answer: 4,
    hints: [
      "Only the molar masses differ."
    ],
    solution: "The ratio is √(64.07/4.003) = 4.00."
  },
  {
    id: "eff-02",
    topic: "states",
    topics: [
      "states",
      "effusion"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question: "An unknown gas effuses at 0.468 times the rate of N₂ (28.02 g/mol) under the same conditions. Find its molar mass in g/mol.",
    tolerance: 1,
    answerUnit: "g/mol",
    "requireUnit": false,
    answer: 128,
    hints: [
      "A slower gas is heavier."
    ],
    solution: "M = 28.02/(0.468)² = 128 g/mol."
  },
  {
    id: "eff-03",
    topic: "states",
    topics: [
      "states",
      "effusion"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question: "At what temperature in kelvin do O₂ molecules have the same root-mean-square speed as He atoms at 100. K?",
    tolerance: 2,
    answerUnit: "K",
    "requireUnit": false,
    answer: 799,
    hints: [
      "Set 3RT/M equal for the two gases."
    ],
    solution: "T/M must match, so T = 100 × 32.00/4.003 = 799 K."
  },
  {
    id: "eff-04",
    topic: "states",
    topics: [
      "states",
      "effusion"
    ],
    difficulty: 4,
    examFocus: "both",
    type: "numeric",
    question: "A vessel holds equal moles of H₂ (2.016 g/mol) and D₂ (4.028 g/mol) and has a pinhole. What is the mole fraction of H₂ in the first gas to escape?",
    tolerance: 0.002,
    answer: 0.586,
    hints: [
      "Each rate is proportional to 1/√M when the mole fractions match."
    ],
    solution: "The relative rates are 1/√2.016 = 0.704 and 1/√4.028 = 0.498. The H₂ fraction is 0.704/1.202 = 0.586."
  },
  {
    id: "eff-05",
    topic: "states",
    topics: [
      "states",
      "effusion"
    ],
    difficulty: 4,
    examFocus: "both",
    type: "mc",
    question: "Two vessels at one temperature have identical pinholes. One holds He at 2.0 atm and the other CH₄ at 1.0 atm. What is the initial ratio of moles of He to moles of CH₄ escaping per second?",
    choices: [
      "2.0",
      "4.0",
      "8.0",
      "1.0"
    ],
    answer: "B",
    hints: [
      "The rate depends on pressure as well as speed."
    ],
    solution: "The rate is proportional to P/√M. The ratio is 2 × √(16.04/4.003) = 4.0."
  }
];
