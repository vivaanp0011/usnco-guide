import type { Problem } from "@/lib/types";

export const electrolysisProblems: Problem[] = [
  {
    id: "el-01",
    topic: "redox",
    topics: ["redox", "electrolysis"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "A power supply drives Ni²⁺ + 2e⁻ → Ni at one electrode. Which electrode is it?",
    choices: ["Positive anode", "Negative anode", "Negative cathode", "Positive cathode"],
    answer: "C",
    hints: ["Locate the electrons in the half-reaction."],
    solution:
      "Ni²⁺ consumes electrons, so this is reduction at the cathode. A power supply delivers electrons to the negative electrode in an electrolytic cell.",
  },
  {
    id: "el-02",
    topic: "redox",
    topics: ["redox", "electrolysis"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "A current of 3.00 A deposits Ni from Ni²⁺ for 20.0 min at 100% current efficiency. How many grams form? Use F = 96,485 C/mol and M(Ni) = 58.69 g/mol.",
    answer: 1.095,
    tolerance: 0.005,
    answerUnit: "g",
    requireUnit: false,
    hints: [
      "Find the charge delivered in 1,200 seconds.",
      "Two moles of electrons make one mole of nickel.",
    ],
    solution:
      "The charge is 3.00 × 1,200 = 3,600 C. Divide by 96,485 to get 0.03731 mol electrons. The 0.01866 mol of Ni formed has mass 0.01866 × 58.69 = 1.095 g.",
  },
  {
    id: "el-03",
    topic: "redox",
    topics: ["redox", "electrolysis"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "The same charge deposits 2.16 g Ag from Ag⁺ and some Al from Al³⁺ in a second cell. Find the mass of Al in grams at 100% efficiency. Use Ag = 108 and Al = 27.0 g/mol.",
    answer: 0.18,
    tolerance: 0.001,
    answerUnit: "g",
    requireUnit: false,
    hints: [
      "Which quantity must be identical in the two cells?",
      "Use the silver mass to count electrons before switching metals.",
    ],
    solution:
      "2.16/108 = 0.0200 mol silver. That accounts for 0.0200 mol electrons in each cell. Aluminum requires three electrons per ion, giving (0.0200/3) × 27.0 = 0.180 g.",
  },
  {
    id: "el-04",
    topic: "redox",
    topics: ["redox", "electrolysis"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "An electrode gains 2.54 g Cu from Cu²⁺ when 9,650 C pass. What percent of the charge went to Cu deposition? Use F = 96,500 C/mol and Cu = 63.5 g/mol.",
    answer: 80,
    tolerance: 0.1,
    answerUnit: "%",
    requireUnit: false,
    hints: [
      "Compute the useful charge from the mass actually measured.",
      "Compare the moles of electrons in the copper reaction with the total.",
    ],
    solution:
      "2.54/63.5 = 0.0400 mol Cu required 0.0800 mol electrons. The charge passed is equivalent to 0.100 mol electrons. The fraction reaching copper is 0.0800/0.100 = 0.800, or 80.0%.",
  },
  {
    id: "el-05",
    topic: "redox",
    topics: ["redox", "electrolysis"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A cell has 1.50 mmol Ag⁺ and 3.00 mmol Cu²⁺. Silver deposits completely before copper, with no other reductions. After 386 C pass, how many mmol Cu²⁺ remain? Use F = 96,500 C/mol.",
    answer: 1.75,
    tolerance: 0.005,
    answerUnit: "mmol",
    requireUnit: false,
    hints: [
      "Count the supply of electrons in mmol.",
      "Subtract the electron cost of Ag before converting what remains to copper.",
    ],
    solution:
      "There are 4.00 mmol electrons. Ag⁺ consumes 1.50 mmol, leaving 2.50 mmol electrons for copper. These reduce 1.25 mmol Cu²⁺. Of the original 3.00 mmol, 1.75 mmol remain.",
  },
];
