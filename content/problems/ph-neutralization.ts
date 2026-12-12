import type { Problem } from "@/lib/types";

export const phNeutralizationProblems: Problem[] = [
  {
    id: "ph-01",
    topic: "acids",
    topics: ["acids", "ph-neutralization"],
    difficulty: 1,
    examFocus: "both",
    type: "mc",
    question:
      "The pH of a dilute solution falls from 5.30 to 3.30. How does the hydrogen ion concentration change?",
    choices: [
      "It doubles.",
      "It falls by a factor of 100.",
      "It rises by a factor of 100.",
      "It rises by a factor of 2.00/5.30.",
    ],
    answer: "C",
    hints: ["A fall of one pH unit increases hydrogen ion concentration tenfold."],
    solution:
      "The final to initial ratio is 10⁻³·³⁰ / 10⁻⁵·³⁰ = 10². The negative sign in the definition reverses the direction of the change.",
  },
  {
    id: "ph-02",
    topic: "acids",
    topics: ["acids", "ph-neutralization"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "At 25 °C, find the pH of 0.00150 M dissolved Ba(OH)₂. Use complete dissociation and ideal concentrations.",
    answer: 11.4771,
    tolerance: 0.01,
    hints: ["Each dissolved formula unit contributes two hydroxide ions."],
    solution:
      "The hydroxide concentration is 0.00300 M. The pOH is −log(0.00300) = 2.523. Subtract this from 14.00 to obtain pH 11.48.",
  },
  {
    id: "ph-03",
    topic: "acids",
    topics: ["acids", "ph-neutralization"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "Mix 25.0 mL of 0.160 M HNO₃ with 15.0 mL of 0.200 M KOH. Assume additive volumes. What is the final pH at 25 °C?",
    answer: 1.60206,
    tolerance: 0.012,
    hints: ["Use mL × mol/L to work directly in millimoles."],
    solution:
      "Acid supplies 4.00 mmol and base consumes 3.00 mmol. There is 1.00 mmol of acid left in 40.0 mL, giving 0.0250 M. Its negative logarithm is 1.60.",
  },
  {
    id: "ph-04",
    topic: "acids",
    topics: ["acids", "ph-neutralization"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "At a temperature where pKw = 13.60, a solution has pH 6.90. What can you conclude?",
    choices: [
      "It is mildly basic.",
      "It is mildly acidic.",
      "It is exactly neutral.",
      "There is insufficient information without its volume.",
    ],
    answer: "A",
    hints: ["Where is the neutral pH at this temperature?"],
    solution:
      "The neutral point is 13.60/2 = 6.80. This solution has pOH 6.70, lower than its pH. It contains more OH⁻ than H⁺.",
  },
  {
    id: "ph-05",
    topic: "acids",
    topics: ["acids", "ph-neutralization"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "Pure water at 25 °C is made 1.00 × 10⁻⁷ M in HCl. Ignore dissolved gases and use Kw = 1.00 × 10⁻¹⁴. What is the pH?",
    answer: 6.791,
    tolerance: 0.009,
    hints: [
      "Hydrogen ions must balance the charges of both chloride and hydroxide.",
      "If h is [H⁺], solve h² − 10⁻⁷h − 10⁻¹⁴ = 0.",
    ],
    solution:
      "The positive root is (1 + √5) × 10⁻⁷ / 2 = 1.618 × 10⁻⁷ M. Its negative log is 6.791. Simply adding the pure-water value to the acid amount would ignore how the extra proton suppresses water ionization.",
  },
];
