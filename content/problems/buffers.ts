import type { Problem } from "@/lib/types";

export const buffersProblems: Problem[] = [
  {
    id: "buf-01",
    topic: "acids",
    topics: ["acids", "buffers"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Each pair of solutions is mixed in equal volumes. Which pair forms a buffer near pH 4.75? For acetic acid, pKₐ = 4.75.",
    choices: [
      "0.10 M HCl and 0.10 M NaOH",
      "0.10 M acetic acid and 0.10 M HCl",
      "0.10 M acetic acid and 0.10 M NaOH",
      "0.10 M acetic acid and 0.10 M sodium acetate",
    ],
    answer: "D",
    hints: [
      "Write a reaction for each mixture before applying the buffer equation.",
      "Look for appreciable amounts of both acetic acid and acetate.",
    ],
    solution:
      "Equal volumes of equal-molar acetic acid and sodium acetate supply equal amounts of HA and A⁻, so the log term is zero. Equimolar NaOH would instead consume essentially all of the acetic acid, leaving the conjugate base at equivalence.",
    tags: ["definition"],
  },
  {
    id: "buf-02",
    topic: "acids",
    topics: ["acids", "Henderson"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "A buffer has [HA] = 0.12 M and [A⁻] = 0.18 M. With Ka = 1.8 × 10⁻⁵, calculate its pH to two decimal places using the Henderson–Hasselbalch equation.",
    answer: 4.92,
    tolerance: 0.009,
    hints: ["$\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\mathrm{A^-}]/[\\mathrm{HA}])$."],
    solution:
      "The conjugate base is more concentrated, so expect pH above pKa. The pKa is −log₁₀(1.8 × 10⁻⁵) ≈ 4.745. Adding log₁₀(0.18/0.12) ≈ 0.176 gives **4.92**.",
    tags: ["Henderson–Hasselbalch"],
    commonWrongApproaches:
      "If the result falls below 4.74, check which species you placed in the numerator.",
  },
  {
    id: "buf-03",
    topic: "acids",
    topics: ["acids", "capacity"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "At fixed total concentration of a weak acid and its conjugate base, which arrangement gives the most capacity to resist small additions of acid or base?",
    choices: [
      "0.050 M HA and 0.050 M A⁻",
      "0.090 M HA and 0.010 M A⁻",
      "0.025 M HA and 0.075 M A⁻",
      "0.005 M HA and 0.095 M A⁻",
    ],
    answer: "A",
    hints: [
      "The two forms protect against different additions. What happens to the ratio if the rarer partner is nearly consumed?",
    ],
    solution:
      "For a fixed total amount, equal amounts give the largest reserve in the smaller of the two pools. A small transfer between them then produces the smallest change in the logarithm of their ratio. The pH is near pKₐ.",
    tags: ["capacity"],
  },
  {
    id: "buf-04",
    topic: "acids",
    topics: ["acids", "dilution"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "A 0.10 M acetic acid / 0.10 M acetate buffer is diluted tenfold. In the ideal buffer approximation, how do pH and capacity per liter change?",
    choices: [
      "pH rises by 1 and capacity per liter falls.",
      "pH and capacity per liter are nearly unchanged.",
      "pH is nearly unchanged and capacity per liter falls.",
      "pH drops by 1 and capacity per liter rises.",
    ],
    answer: "C",
    hints: [
      "Divide both concentrations in the log term by ten. Then count the moles in a fresh one-liter sample.",
    ],
    solution:
      "Both concentrations become 0.010 M, so their ratio stays one. Now a liter contains only one tenth as many moles of each partner. A fixed dose of acid per liter therefore causes a larger pH change.",
    tags: ["dilution"],
  },
  {
    id: "buf-05",
    topic: "acids",
    topics: ["acids", "blood"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "In a model carbonate buffer, pH = 6.10 + log([HCO₃⁻]/[CO₂(aq)]). Dissolved CO₂ doubles before [HCO₃⁻] changes appreciably. How does pH respond?",
    choices: [
      "It increases by 0.30.",
      "It decreases by 0.30.",
      "It decreases by 0.60.",
      "It halves.",
    ],
    answer: "B",
    hints: [
      "Think of CO₂ as the acid side in this model.",
      "Doubling the denominator halves the ratio. What is log₁₀(1/2)?",
    ],
    solution:
      "Subtract the initial expression from the final one. The constant 6.10 cancels and the difference of logarithms is log₁₀(1/2) = −0.301. The sign makes sense because more dissolved CO₂ increases the acid side.",
    tags: ["physiology"],
  },
  {
    id: "buf-06",
    topic: "acids",
    topics: ["acids", "calculation"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "Mix $50.\\,\\mathrm{mL}$ of $0.20\\,\\mathrm{M}$ acetic acid with $50.\\,\\mathrm{mL}$ of $0.12\\,\\mathrm{M}$ $\\mathrm{NaOH}$ ($K_a=1.8\\times10^{-5}$). Final pH after reaction (two decimals).",
    answer: 4.92,
    tolerance: 0.009,
    hints: [
      "Neutralization leaves mmol HA and mmol A⁻; use Henderson–Hasselbalch on moles ratio after dilution to 100 mL.",
    ],
    solution:
      "mmol HA $=10$, mmol OH⁻ $=6$ → 4 mmol HA and 6 mmol A⁻ in 0.100 L. Ratio $6/4=1.5$; $\\mathrm{pH}=4.74+\\log(1.5)=4.92$.",
    tags: ["mixing"],
  },
  {
    id: "buf-07",
    topic: "acids",
    topics: ["acids", "range"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "At pH 9.25 a 0.10 M buffer contains equal amounts of its two forms. What is the pKₐ of the acid in this pair?",
    choices: ["4.75", "10.25", "7.00", "9.25"],
    answer: "D",
    hints: ["Evaluate the logarithm of the base-to-acid ratio."],
    solution:
      "Equal amounts give a ratio of one. Its logarithm is zero, leaving pH = pKₐ. The value 4.75 is the pK_b of the conjugate base at 25 °C.",
    tags: ["range"],
  },
  {
    id: "buf-08",
    topic: "acids",
    topics: ["acids", "common-ion"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "A small amount of soluble NaA is added to a solution of weak HA at fixed temperature with negligible volume change. What happens to the pH and to the fraction of HA that ionizes?",
    choices: [
      "pH increases and the fraction ionized decreases.",
      "Both increase.",
      "pH decreases and the fraction ionized increases.",
      "Both decrease.",
    ],
    answer: "A",
    hints: ["A⁻ is a product of the acid dissociation equilibrium."],
    solution:
      "Adding A⁻ raises the reaction quotient. Recombination consumes H⁺ until the quotient returns to Kₐ. Fewer HA molecules ionize, the free H⁺ concentration falls and pH rises.",
    tags: ["common ion"],
  },
];
