import type { Problem } from "@/lib/types";

export const ratesAndEnergyProblems: Problem[] = [
  {
    id: "re-01",
    topic: "kinetics",
    topics: ["kinetics", "rates-and-energy"],
    difficulty: 1,
    examFocus: "both",
    type: "numeric",
    question:
      "For 3 A → B, the concentration of A decreases at 0.024 M/s. At what rate in M/s is B being formed?",
    answer: 0.008,
    tolerance: 0.00005,
    answerUnit: "M/s",
    requireUnit: false,
    hints: ["Three A must be consumed for each B produced."],
    solution:
      "The ratio of production to consumption rates is 1/3. The positive formation rate is 0.024/3 = 0.0080 M/s.",
  },
  {
    id: "re-02",
    topic: "kinetics",
    topics: ["kinetics", "rates-and-energy"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "On a graph of [A] versus time, which quantity gives the instantaneous disappearance rate of a reactant A at 30 s?",
    choices: [
      "The slope joining the points at 0 and 30 s",
      "The area under the curve to 30 s",
      "The negative of the tangent slope at 30 s",
      "The reciprocal of [A] at 30 s",
    ],
    answer: "C",
    hints: ["An average uses two separated times. An instantaneous rate is a derivative."],
    solution:
      "The tangent slope is d[A]/dt at 30 s. The concentration is falling, so its negative gives a positive disappearance rate. A secant slope would average over an interval.",
  },
  {
    id: "re-03",
    topic: "kinetics",
    topics: ["kinetics", "rates-and-energy"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "The forward barrier is 64 kJ/mol and the products are 18 kJ/mol below the reactants. What is the reverse barrier in kJ/mol?",
    answer: 82,
    tolerance: 0.1,
    answerUnit: "kJ/mol",
    requireUnit: false,
    hints: ["Start at the product level and measure upward to the same peak."],
    solution:
      "Putting the reactants at zero places the peak at +64 and products at −18. The reverse climb is 64 − (−18) = 82 kJ/mol.",
  },
  {
    id: "re-04",
    topic: "kinetics",
    topics: ["kinetics", "rates-and-energy"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "A reaction coordinate diagram has three distinct peaks and no additional valleys besides those between peaks and the two endpoints. How many intermediates are shown?",
    choices: ["Two", "Three", "Four", "Five"],
    answer: "A",
    hints: ["Look for valleys between consecutive peaks."],
    solution:
      "The first and second peaks enclose one valley. The second and third enclose another. The starting and final species are endpoints.",
  },
  {
    id: "re-05",
    topic: "kinetics",
    topics: ["kinetics", "rates-and-energy"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A two-step path begins at 0 kJ/mol. The first forward barrier is 47 kJ/mol, and its reverse barrier is 72 kJ/mol. The second transition state is 36 kJ/mol above the original reactants. Find the second forward barrier in kJ/mol.",
    answer: 61,
    tolerance: 0.2,
    answerUnit: "kJ/mol",
    requireUnit: false,
    hints: [
      "The reverse barrier of the first step is measured from the intermediate.",
      "Find the intermediate level by subtracting 72 from the height of the first peak.",
    ],
    solution:
      "The first peak lies at +47. Traveling backward from the intermediate requires a climb of 72, so the intermediate lies at 47 − 72 = −25. The second climb is 36 − (−25) = 61 kJ/mol.",
  },
];
