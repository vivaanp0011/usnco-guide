import type { Problem } from "@/lib/types";

export const mechanismProblems: Problem[] = [
  {
    id: "mech-01",
    topic: "kinetics",
    topics: ["kinetics", "reaction-mechanisms"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "A proposed pathway is A + C → I, then I + B → P + C. Classify I and C.",
    choices: [
      "I is a catalyst and C an intermediate",
      "Both are catalysts",
      "I is an intermediate and C a catalyst",
      "Both are net reactants",
    ],
    answer: "C",
    hints: ["Track which species must be present before the first step can occur."],
    solution:
      "I is produced and then consumed. C starts as a reactant and is regenerated. Both cancel when the steps are added to give A + B → P.",
  },
  {
    id: "mech-02",
    topic: "kinetics",
    topics: ["kinetics", "reaction-mechanisms"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "I is supplied at 0.0240 M/s and lost through independent first-order paths with constants 2.00 and 6.00 s⁻¹. What is its steady concentration in M?",
    answer: 0.003,
    tolerance: 0.000015,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Add both disappearance rates.",
      "At steady state the sum of the loss rates equals the supply.",
    ],
    solution:
      "The loss rate is (2.00 + 6.00)[I]. Equating that to 0.0240 M/s gives [I] = 0.0240/8.00 = 0.00300 M.",
  },
  {
    id: "mech-03",
    topic: "kinetics",
    topics: ["kinetics", "reaction-mechanisms"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "For 2A ⇌ I in rapid equilibrium followed by slow elementary I + B → P, what rate dependence is predicted at fixed temperature?",
    choices: ["[A]²[B]", "[A][B]", "[A]²/[B]", "[A]⁴[B]²"],
    answer: "A",
    hints: ["Use the first step to eliminate the intermediate from the second step’s law."],
    solution:
      "The equilibrium ratio is K = [I]/[A]². Substituting [I] = K[A]² into k₂[I][B] gives k₂K[A]²[B]. The powers describe this mechanism under its stated assumptions.",
  },
  {
    id: "mech-04",
    topic: "kinetics",
    topics: ["kinetics", "reaction-mechanisms"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "I can either return to A at 12.0 s⁻¹ or react with B at 80.0 M⁻¹ s⁻¹ to form P. At which [B] in M will 75.0% of newly formed I become P? Hold [B] constant.",
    answer: 0.45,
    tolerance: 0.002,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Compare the two first-order exit rates per I.",
      "For 75% to go forward, the forward rate has to be three times the reverse rate.",
    ],
    solution:
      "The forward fraction is 80[B]/(12 + 80[B]). The required 3:1 split means 80[B] = 3 × 12. Thus [B] = 0.450 M.",
  },
  {
    id: "mech-05",
    topic: "kinetics",
    topics: ["kinetics", "reaction-mechanisms"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "At constant [A], a mechanism predicts a rate proportional to [B]²/(b + [B]), where b is a fixed positive concentration. By what factor does rate increase as [B] rises from b to 2b?",
    answer: 2.667,
    tolerance: 0.006,
    hints: [
      "Evaluate the expression at b and at 2b before taking a ratio.",
      "The numerator grows fourfold. The denominator grows by a different factor.",
    ],
    solution:
      "Initially the expression equals b²/(2b) = b/2. It then becomes 4b²/(3b) = 4b/3. Dividing the two gives 8/3 ≈ 2.67, between the factors two and four for the limiting orders.",
  },
];
