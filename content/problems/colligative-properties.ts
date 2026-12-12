import type { Problem } from "@/lib/types";

export const colligativePropertiesProblems: Problem[] = [
  {
    id: "cp-01",
    topic: "stoichiometry",
    topics: ["stoichiometry", "colligative-properties"],
    difficulty: 1,
    examFocus: "both",
    type: "numeric",
    question:
      "A solution contains 0.120 mol of glucose in 240 g of water. What is the molality in mol/kg?",
    answer: 0.5,
    tolerance: 0.003,
    answerUnit: "mol/kg",
    requireUnit: false,
    hints: ["Convert the solvent mass to kilograms."],
    solution:
      "There are 0.240 kg of solvent, so the molality is 0.120/0.240 = 0.500 mol/kg. Neither the solution volume nor the mass of glucose enters this denominator.",
  },
  {
    id: "cp-02",
    topic: "stoichiometry",
    topics: ["stoichiometry", "colligative-properties"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "Dissolve 5.0 g of each solute separately in 500 g of water. Assuming ideal dissociation, which solution starts boiling at the highest temperature?",
    choices: ["Glucose, 180 g/mol", "Urea, 60 g/mol", "NaCl, 58.4 g/mol", "CaCl₂, 111 g/mol"],
    answer: "C",
    hints: [
      "Which quantities in the boiling-point equation are common to all four samples?",
      "Compare i divided by molar mass.",
    ],
    solution:
      "NaCl gives 2/58.4 = 0.0342 mol particles per gram. CaCl₂ supplies 3/111 = 0.0270. Urea and glucose give only 0.0167 and 0.00556. NaCl has the largest effective molality.",
  },
  {
    id: "cp-03",
    topic: "stoichiometry",
    topics: ["stoichiometry", "colligative-properties"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "A solution of 0.0200 mol of ideal CaCl₂ in 250.0 g water starts freezing at what temperature in °C? Pure water freezes at 0 °C and Kf = 1.86 °C kg/mol.",
    answer: -0.4464,
    tolerance: 0.004,
    answerUnit: "°C",
    requireUnit: false,
    hints: [
      "The depression is a positive magnitude. The question asks for the temperature itself.",
    ],
    solution:
      "CaCl₂ releases three ions. The particle molality is 3(0.0200)/0.2500 = 0.240 mol/kg. Subtract the depression 0.4464 °C from zero.",
  },
  {
    id: "cp-04",
    topic: "stoichiometry",
    topics: ["stoichiometry", "colligative-properties"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "A solute associates into dimers. If you use a measured freezing-point change and assume every molecule remains separate, what happens to the inferred molar mass?",
    choices: [
      "It is too high.",
      "It is too low.",
      "It is correct because mass is conserved.",
      "Its error depends only on the solvent mass.",
    ],
    answer: "A",
    hints: [
      "If two molecules become one particle, how will the measured particle count compare with the number of original molecules?",
    ],
    solution:
      "Association reduces the number of dissolved particles. Assuming one particle per molecule underestimates moles. Dividing the correct sample mass by too few moles overestimates the molar mass.",
  },
  {
    id: "cp-05",
    topic: "stoichiometry",
    topics: ["stoichiometry", "colligative-properties"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A solution contains 1.80 g glucose (180 g/mol) and 0.0100 mol of an unknown salt in a total volume of 0.500 L. Its osmotic pressure against water is 1.477 atm at 300 K. Find the apparent van ’t Hoff factor of the salt. Use R = 0.08206 L atm mol⁻¹ K⁻¹.",
    answer: 2,
    tolerance: 0.02,
    hints: [
      "Find the total moles of particles from the pressure.",
      "Subtract the contribution from the glucose before dividing by the salt amount.",
    ],
    solution:
      "The apparent number of moles of particles is ΠV/(RT) = 1.477(0.500)/(0.08206 × 300) = 0.0300. Glucose accounts for 0.0100 mol, leaving 0.0200 mol particles from 0.0100 mol salt. Their ratio is 2.00.",
  },
];
