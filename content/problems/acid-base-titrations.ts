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
      "At the equivalence point of a strong acid–strong base titration in water at $25^\\circ\\mathrm{C}$, the pH is:",
    choices: ["Below 7", "7", "Above 7", "Equal to $\\mathrm{p}K_a$ of the acid"],
    answer: "B",
    hints: ["Only spectator ions and water remain (no hydrolysis of strong conjugates)."],
    solution: "Neutralization of strong acid + strong base gives a neutral salt solution: pH $\\approx 7$.",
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
      "Weak acid HA titrated with NaOH: before equivalence, the pH is best estimated by:",
    choices: [
      "Henderson–Hasselbalch on HA/A⁻",
      "Treating HA as a strong acid ($[\\mathrm{H^+}]=C_0$ only)",
      "Setting pH = 14 at half-equivalence",
      "Using only $K_w$ with no acid/base pair",
    ],
    answer: "A",
    hints: ["Buffer region between start and equivalence."],
    solution:
      "Before equivalence you have a buffer of HA and A⁻; Henderson–Hasselbalch applies.",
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
      "Half-equivalence for a weak acid titration occurs when pH equals what quantity (numerical if $\\mathrm{p}K_a=4.75$)?",
    answer: 4.75,
    tolerance: 0.01,
    hints: ["At half-equivalence, $[\\mathrm{HA}]=[\\mathrm{A^-}]$."],
    solution:
      "When $[\\mathrm{HA}]=[\\mathrm{A^-}]$, Henderson–Hasselbalch gives $\\mathrm{pH}=\\mathrm{p}K_a=4.75$.",
    tags: ["half-equivalence"],
  },
  {
    id: "tit-04",
    topic: "acids",
    topics: ["acids", "titration"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "At equivalence for weak acid + strong base, pH is usually:",
    choices: [
      "Exactly 7",
      "Greater than 7 (basic) due to $\\mathrm{A^-}$ hydrolysis",
      "Less than 7",
      "Undefined",
    ],
    answer: "B",
    hints: ["Conjugate base of weak acid hydrolyzes water."],
    solution:
      "$\\mathrm{A^- + H_2O \\rightleftharpoons HA + OH^-}$ raises pH above 7 at equivalence.",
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
    solution: "$V_b = (0.100)(25.0)/(0.050) = 50.\\,\\mathrm{mL}$.",
    tags: ["stoichiometry"],
  },
  {
    id: "tit-06",
    topic: "acids",
    topics: ["acids", "indicators"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Choose an indicator with $\\mathrm{p}K_{\\mathrm{in}}$ near the equivalence pH so that:",
    choices: [
      "Color change occurs far from equivalence",
      "Sharp color change brackets the steep pH jump",
      "Indicator is always blue",
      "pH stays constant",
    ],
    answer: "B",
    hints: ["Indicator transitions where steep part of titration curve occurs."],
    solution:
      "The endpoint should fall on the steep region of the curve, near equivalence pH.",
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
      "After adding $75\\%$ of the equivalence volume of NaOH to a weak acid, $\\mathrm{pH} = \\mathrm{p}K_a + \\log(3)$. If $\\mathrm{p}K_a=4.74$, compute pH (two decimals).",
    answer: 5.22,
    tolerance: 0.05,
    hints: ["75% titrated → $[\\mathrm{A^-}]/[\\mathrm{HA}] = 3/1$."],
    solution: "$\\mathrm{pH} = 4.74 + 0.48 = 5.22$.",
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
      "Which titration has the smallest pH change near equivalence (same concentrations)?",
    choices: [
      "Strong acid + strong base",
      "Weak acid + strong base",
      "Weak acid + weak base",
      "Strong acid + excess strong base",
    ],
    answer: "C",
    hints: ["Both components weak → shallow buffer and shallow jump."],
    solution:
      "Weak acid + weak base titrations lack a long steep region; pH changes gradually near equivalence.",
    tags: ["curve shape"],
  },
];