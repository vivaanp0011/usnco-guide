import type { Problem } from "@/lib/types";

export const unitCellsProblems: Problem[] = [
  {
    id: "uc-01",
    topic: "states",
    topics: ["states", "unit-cells"],
    difficulty: 1,
    examFocus: "both",
    type: "numeric",
    question:
      "A fully occupied site centered on the edge of a cubic cell contributes what fraction of an atom to that cell?",
    answer: 0.25,
    tolerance: 0,
    hints: ["Look at the edge end-on and count the squares meeting there."],
    solution:
      "Four cubes share the edge. The contribution is 1/4 = 0.25. Eight cubes would share a corner.",
  },
  {
    id: "uc-02",
    topic: "states",
    topics: ["states", "unit-cells"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "X occupies every corner and the body center of a cubic cell. Y occupies every face center. What is the empirical formula?",
    choices: ["XY", "X₂Y₃", "XY₃", "X₃Y₂"],
    answer: "B",
    hints: ["Treat the body-center atom and the corner atoms separately."],
    solution:
      "The X count is 8(1/8) + 1 = 2. The Y count is 6(1/2) = 3. The smallest integer ratio gives X₂Y₃.",
  },
  {
    id: "uc-03",
    topic: "states",
    topics: ["states", "unit-cells"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "A face-centered cubic metal has a cell edge of 408 pm. Under the hard-sphere model, what is its atomic radius in pm?",
    answer: 144.2498,
    tolerance: 0.6,
    answerUnit: "pm",
    requireUnit: false,
    hints: ["Three centers lie on the face diagonal. How many radii span its length?"],
    solution:
      "The face diagonal has length 408√2 pm, equal to four radii. Dividing by four gives 144 pm. Halving the edge would describe contact along an edge instead.",
  },
  {
    id: "uc-04",
    topic: "states",
    topics: ["states", "unit-cells"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "How does the nearest-neighbor count change on going from hexagonal close packing to face-centered cubic close packing?",
    choices: [
      "It rises from 6 to 12.",
      "It rises from 8 to 12.",
      "It falls from 12 to 8.",
      "It remains 12.",
    ],
    answer: "D",
    hints: ["Count the neighbors in the layer above, within the layer and below it."],
    solution:
      "Both structures give each atom six coplanar neighbors and three in each adjacent layer. A change in the third layer’s position distinguishes the stacking sequences.",
  },
  {
    id: "uc-05",
    topic: "states",
    topics: ["states", "unit-cells"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A face-centered cubic elemental solid has an edge length of 400.0 pm and a density of 6.00 g/cm³. Infer its molar mass in g/mol. Use Nₐ = 6.022 × 10²³ mol⁻¹.",
    answer: 57.8112,
    tolerance: 0.15,
    answerUnit: "g/mol",
    requireUnit: false,
    hints: [
      "Convert pm to cm and cube the result.",
      "Density times cell volume gives the mass of four atoms.",
    ],
    solution:
      "The volume is (4.000 × 10⁻⁸)³ = 6.400 × 10⁻²³ cm³. Multiplying by 6.00 gives 3.840 × 10⁻²² g per cell. Multiply by Nₐ and divide by four to get 57.8 g/mol.",
  },
];
