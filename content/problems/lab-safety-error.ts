import type { Problem } from "@/lib/types";

export const labSafetyErrorProblems: Problem[] = [
  {
    id: "lse-01",
    topic: "descriptive",
    topics: ["descriptive", "lab", "safety"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question: "Which lab action is **least** appropriate when diluting a concentrated acid?",
    choices: [
      "Add acid slowly to water with stirring",
      "Use a face shield and splash goggles",
      "Add water to concentrated acid in the beaker",
      "Work in a fume hood if vapors are possible",
    ],
    answer: "C",
    hints: [
      "Recall the mnemonic: acid to water, never water to acid.",
      "The first drops of water into conc. acid can boil and spatter.",
    ],
    solution:
      "Never add water to concentrated acid; add acid to water slowly. (A), (B), and (D) are standard safe practices.",
    tags: ["safety"],
  },
  {
    id: "lse-02",
    topic: "descriptive",
    topics: ["descriptive", "lab", "measurement"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question:
      "A balance reads $1.024\\,\\mathrm{g}$ on a penny. How many **significant figures** are in this measurement?",
    choices: ["3", "4", "5", "6"],
    answer: "B",
    hints: [
      "All digits shown on a calibrated instrument are significant, including zeros between nonzero digits.",
    ],
    solution:
      "The zero lies between nonzero digits in 1.024. Dropping it would change the reading to 1.24. This interior zero is significant, giving **four** significant figures. A leading zero used only to locate the decimal point would be different.",
    tags: ["sig figs"],
  },
  {
    id: "lse-03",
    topic: "descriptive",
    topics: ["descriptive", "lab", "error"],
    difficulty: 2,
    examFocus: "foundations",
    type: "numeric",
    question:
      "A standard has a mass of 2.50 g. A measurement gives 2.38 g. What is the magnitude of the percent error, to one decimal place?",
    answer: 4.8,
    tolerance: 0.049,
    hints: [
      "$\\%\\,\\mathrm{error} = |(\\mathrm{experimental} - \\mathrm{accepted}) / \\mathrm{accepted}| \\times 100\\%$.",
    ],
    solution:
      "The measurement is low by 2.50 − 2.38 = 0.12 g. Divide by the accepted mass, 2.50 g, to express this difference relative to the standard. Multiply 0.12/2.50 by 100 to get **4.8%**. The question asks for the magnitude.",
    tags: ["percent error"],
    answerUnit: "%",
    requireUnit: false,
  },
  {
    id: "lse-04",
    topic: "descriptive",
    topics: ["descriptive", "lab", "units"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question: "Which volume is **largest**?",
    choices: [
      "$25\\,\\mathrm{mL}$",
      "$0.030\\,\\mathrm{L}$",
      "$2.5 \\times 10^{-5}\\,\\mathrm{m^3}$",
      "$2.2 \\times 10^{4}\\,\\mu\\mathrm{L}$",
    ],
    answer: "B",
    hints: [
      "Express each volume in mL. A meter is 100 cm, so a cubic meter contains 100³ cubic centimeters.",
      "Each cubic centimeter is one milliliter. Multiply a value in cubic meters by one million.",
    ],
    solution:
      "In mL the choices are 25, 30, 25 and 22. In particular, 2.5 × 10⁻⁵ m³ × 10⁶ mL/m³ = 25 mL. The largest is 0.030 L, or 30 mL.",
    tags: ["units"],
    commonWrongApproaches:
      "One cubic meter holds 1000 L. Another factor of 1000 converts liters to milliliters.",
  },
  {
    id: "lse-05",
    topic: "descriptive",
    topics: ["descriptive", "lab", "glassware"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Which piece of glassware should you choose to deliver **exactly** $10.00\\,\\mathrm{mL}$ of solution to a flask?",
    choices: ["Graduated cylinder", "Beaker", "Erlenmeyer flask", "Volumetric pipette"],
    answer: "D",
    hints: ['Look for calibrated "to deliver" (TD) glassware with a single fill line.'],
    solution:
      "A volumetric pipette is designed to deliver one fixed volume accurately. Graduated cylinders and beakers are less precise for exact transfers.",
    tags: ["technique"],
  },
  {
    id: "lse-06",
    topic: "descriptive",
    topics: ["descriptive", "lab", "error"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "Masses (g) of a metal slug: $5.12$, $5.18$, $5.15$, $5.11$. What is the **average** mass to two decimal places?",
    answer: 5.14,
    tolerance: 0.0049,
    hints: ["Sum the four values and divide by 4."],
    solution:
      "The four measurements total 20.56 g. The count of trials is exact, so dividing by four gives a mean of **5.14 g**. As a check, this lies between the smallest and largest observations.",
    tags: ["precision"],
    answerUnit: "g",
    requireUnit: false,
  },
  {
    id: "lse-07",
    topic: "descriptive",
    topics: ["descriptive", "lab", "safety"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question:
      'An unknown bottle has a torn label but smells strongly of vinegar and the word "corrosive" is visible. What is the best first step?',
    choices: [
      "Open and sniff directly to identify it",
      "Neutralize with base in an open beaker",
      "Treat as hazardous; do not use until identified; notify instructor",
      "Pour a small amount down the drain with water",
    ],
    answer: "C",
    hints: ["When identity is uncertain, assume the worst-case hazard class."],
    solution:
      "Unknown or mislabeled reagents must not be used until properly identified. Report to the instructor and follow institutional waste protocols.",
    tags: ["safety"],
  },
  {
    id: "lse-08",
    topic: "descriptive",
    topics: ["descriptive", "lab", "error"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Several readings of the same buret level scatter above and below 0.48 mL. What feature of these measurements can be judged without a calibrated reference?",
    choices: [
      "The precision of the readings",
      "The accuracy of the mean",
      "The calibration offset of the buret",
      "The true liquid volume",
    ],
    answer: "A",
    hints: [
      "A reference value is needed to measure bias. Which quantity can be summarized from the spread alone?",
    ],
    solution:
      "The scatter tells you how closely repeated readings agree. That measures precision. The readings could all share a calibration offset, so their agreement alone cannot establish accuracy.",
    tags: ["precision"],
  },
];
