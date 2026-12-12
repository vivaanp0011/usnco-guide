import type { Problem } from "@/lib/types";

export const acidBaseTitrationsProblems: Problem[] = [
  {
    id: "tit-01",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "At 25 °C a dilute solution of HCl is titrated with NaOH. At equivalence, what is the approximate pH?",
    choices: ["1", "It depends on which reagent was more concentrated.", "12", "7"],
    answer: "D",
    hints: ["Only spectator ions and water remain (no hydrolysis of strong conjugates)."],
    solution:
      "At equivalence the moles of H⁺ and OH⁻ match. Sodium and chloride have negligible acid–base effects, so water sets equal concentrations of H⁺ and OH⁻, each about 10⁻⁷ M at 25 °C.",
    tags: ["equivalence"],
  },
  {
    id: "tit-02",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A monoprotic weak acid is titrated with NaOH. One third of the initial acid has been neutralized and both buffer components are appreciable. How can you estimate the pH?",
    choices: ["pH ≈ pKₐ − log 2", "pH ≈ pKₐ + log 2", "pH ≈ pKₐ − log 3", "pH ≈ pKₐ"],
    answer: "A",
    hints: [
      "Imagine starting with 3.00 mmol HA. How much A⁻ has been produced and how much HA remains?",
    ],
    solution:
      "For every three moles of initial acid, one becomes A⁻ and two remain HA. The buffer ratio is 1/2, giving pH ≈ pKₐ + log(1/2). A pH below pKₐ agrees with the excess of the acid form.",
    tags: ["weak acid"],
  },
  {
    id: "tit-03",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "A weak monoprotic acid with pKₐ = 4.75 is titrated with NaOH. Estimate the pH at half-equivalence.",
    answer: 4.75,
    tolerance: 0.01,
    hints: ["At half-equivalence, $[\\mathrm{HA}]=[\\mathrm{A^-}]$."],
    solution:
      "Halfway to equivalence, the base has converted half of the original HA into A⁻. The two amounts share the same volume, so their concentration ratio is 1. The correction log₁₀(1) vanishes, giving pH ≈ pKa = **4.75**.",
    tags: ["half-equivalence"],
    commonWrongApproaches: "Half the equivalence volume does not mean half the pH at equivalence.",
  },
  {
    id: "tit-04",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A 0.10 M acetic acid solution is titrated with 0.10 M NaOH at 25 °C. Which species has the largest effect on the pH at equivalence?",
    choices: [
      "Unreacted NaOH left after neutralization",
      "Acetate accepting a proton from water",
      "Na⁺ hydrolyzing to form hydronium",
      "Acetic acid dissociating at its original concentration",
    ],
    answer: "B",
    hints: ["Write the net reaction and look at what remains after equal amounts react."],
    solution:
      "At equivalence there is no stoichiometric excess of NaOH. The salt solution contains acetate, which reacts with water to form acetic acid and hydroxide. That reaction explains why this equivalence point lies above pH 7.",
    tags: ["equivalence pH"],
  },
  {
    id: "tit-05",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "$25.0\\,\\mathrm{mL}$ of $0.100\\,\\mathrm{M}$ HCl requires what volume (mL) of $0.050\\,\\mathrm{M}$ NaOH to reach equivalence?",
    answer: 50,
    tolerance: 0.5,
    hints: ["$M_a V_a = M_b V_b$ for 1:1 stoichiometry."],
    solution:
      "HCl and NaOH neutralize 1:1. The acid contains 25.0 × 0.100 = 2.50 mmol of H⁺. Each mL of base supplies 0.050 mmol of OH⁻, so 2.50/0.050 = **50 mL** is required. The base is half as concentrated and takes twice the volume.",
    tags: ["stoichiometry"],
    answerUnit: "mL",
    requireUnit: false,
  },
  {
    id: "tit-06",
    topic: "acids",
    topics: ["acids", "indicators"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A titration curve has pH 6.9 at 19.95 mL, 8.7 at 20.00 mL (equivalence) and 10.1 at 20.05 mL. Which indicator range gives the most reliable endpoint?",
    choices: ["3.1–4.4", "6.0–7.6", "8.2–10.0", "10.5–12.0"],
    answer: "C",
    hints: ["Look for the entire transition to fit inside the steep rise."],
    solution:
      "The range 8.2–10.0 includes the equivalence pH and fits within the pH change produced by 0.10 mL of titrant. The range 6.0–7.6 begins changing earlier, on a less steep part of the curve.",
    tags: ["indicator"],
  },
  {
    id: "tit-07",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "A weak monoprotic acid of pKₐ 4.74 is titrated with NaOH. Estimate the pH after adding 75% of the equivalence volume. Give two decimal places.",
    answer: 5.22,
    tolerance: 0.009,
    hints: ["75% titrated → $[\\mathrm{A^-}]/[\\mathrm{HA}] = 3/1$."],
    solution:
      "The amounts of A⁻ and HA are proportional to 0.75 and 0.25. Their ratio is 3, so pH = 4.74 + log₁₀(3) = 5.22.",
    tags: ["buffer region"],
  },
  {
    id: "tit-08",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Four titrations use 0.10 M reagents at 25 °C. Which pair gives the least pronounced pH jump at equivalence?",
    choices: ["HCl and NaOH", "Acetic acid and NaOH", "HCl and ammonia", "Acetic acid and ammonia"],
    answer: "D",
    hints: [
      "Look for the pair that produces two ions capable of acid–base reactions. Consider what buffers the solution just before and just after equivalence.",
    ],
    solution:
      "With acetic acid and ammonia, the HA/A⁻ pair buffers before equivalence and the NH₄⁺/NH₃ pair buffers beyond it. The change in pH over a small added volume is much smaller than when one reagent is strong.",
    tags: ["curve shape"],
  },
];
