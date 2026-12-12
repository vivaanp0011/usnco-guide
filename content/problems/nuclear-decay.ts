import type { Problem } from "@/lib/types";

export const nuclearDecayProblems: Problem[] = [
  {
    id: "dec-01",
    topic: "atomic",
    topics: ["atomic", "nuclear-decay"],
    difficulty: 1,
    examFocus: "both",
    type: "mc",
    question: "Fluorine-18 (Z = 9) emits a positron. Which daughter nucleus forms?",
    choices: ["Oxygen-17", "Oxygen-18", "Neon-18", "Fluorine-17"],
    answer: "B",
    hints: ["Positron emission converts a proton to a neutron."],
    solution:
      "The positron carries charge +1 and has no nucleons. The daughter has Z = 8 and A = 18, so it is oxygen-18.",
  },
  {
    id: "dec-02",
    topic: "atomic",
    topics: ["atomic", "nuclear-decay"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "A nucleus starts with 84 protons and 126 neutrons. It emits an alpha particle and then a beta-minus particle. How many neutrons are left in the final nucleus?",
    answer: 123,
    tolerance: 0,
    hints: [
      "An alpha particle removes two neutrons. What does beta-minus decay do to one of the remaining neutrons?",
    ],
    solution:
      "The original mass number is 210. Alpha decay gives A = 206 and Z = 82. Beta-minus decay changes Z to 83, leaving 206 − 83 = 123 neutrons.",
  },
  {
    id: "dec-03",
    topic: "atomic",
    topics: ["atomic", "nuclear-decay"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "A nuclide has a half-life of 10.0 h. What percentage of the original nuclei remain after 15.0 h?",
    answer: 35.3553,
    tolerance: 0.12,
    answerUnit: "%",
    requireUnit: false,
    hints: ["Use a fractional exponent in the half-life expression."],
    solution:
      "The time spans 1.50 half-lives. The remaining fraction is (1/2)¹·⁵ = 0.35355. Multiplying by 100 gives 35.4%. Linear interpolation between 50% and 25% would overestimate it.",
  },
  {
    id: "dec-04",
    topic: "atomic",
    topics: ["atomic", "nuclear-decay"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "A constant positive background is left in two readings of a decaying sample. What is the effect on the half-life calculated from those readings?",
    choices: [
      "It is too short.",
      "There is no error because the same background is added twice.",
      "It is too long.",
      "The direction depends on the interval between readings.",
    ],
    answer: "C",
    hints: ["Compare the ratios 50/100 and (50 + 10)/(100 + 10)."],
    solution:
      "A fixed positive background pulls the ratio of later to earlier counts toward one. The apparent decay is slower, giving a smaller inferred decay constant and a longer half-life.",
  },
  {
    id: "dec-05",
    topic: "atomic",
    topics: ["atomic", "nuclear-decay"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A detector sees only X and Y, which have half-lives of 2.0 h and 4.0 h and stable daughters. The total rate starts at 800 counts/min and falls to 300 counts/min after 4.0 h. What was X’s initial rate in counts/min?",
    answer: 400,
    tolerance: 1,
    answerUnit: "counts/min",
    requireUnit: false,
    hints: [
      "Let X contribute x initially, so Y contributes 800 − x.",
      "At 4 h, X has passed through two half-lives and Y through one.",
    ],
    solution:
      "The later count is x/4 + (800 − x)/2 = 300. Rearranging gives 400 − x/4 = 300, so x = 400 counts/min. After four hours their separate contributions are 100 and 200.",
  },
];
