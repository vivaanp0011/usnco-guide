import type { Problem } from "@/lib/types";

export const weakAcidsProblems: Problem[] = [
  {
    id: "wac-01",
    topic: "acids",
    topics: ["acids", "Ka"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For $\\mathrm{HA(aq) \\rightleftharpoons H^+(aq) + A^-(aq)}$, which expression is $K_a$?",
    choices: [
      "$K_a = [\\mathrm{HA}]/[\\mathrm{H^+}][\\mathrm{A^-}]$",
      "$K_a = [\\mathrm{H^+}]^2$",
      "$K_a = [\\mathrm{H^+}][\\mathrm{A^-}]/[\\mathrm{HA}]$",
      "$K_a = K_w/[\\mathrm{OH^-}]$",
    ],
    answer: "C",
    hints: ["Acid dissociation constant: products over reactant, omit pure solvent."],
    solution:
      "Each HA that ionizes produces one H⁺ and one A⁻. Their concentrations go in the numerator, and the concentration of undissociated HA goes below. The pure liquid solvent is omitted, giving Ka = [H⁺][A⁻]/[HA].",
    tags: ["Ka"],
  },
  {
    id: "wac-02",
    topic: "acids",
    topics: ["acids", "pH"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "A $0.10\\,\\mathrm{M}$ weak acid has $K_a = 1.0\\times10^{-5}$. Using the small-$x$ approximation, find pH (two decimal places).",
    answer: 3,
    tolerance: 0.009,
    hints: ["$[\\mathrm{H^+}] \\approx \\sqrt{K_a C_0}$ when $x \\ll C_0$."],
    solution:
      "Let x be the concentration ionized. In Ka = x²/(0.10 − x), take 0.10 − x ≈ 0.10. Then x = √(10⁻⁵ × 0.10) = 10⁻³ M and the pH is **3.00**. Only 1% of HA ionizes, so the approximation is reasonable.",
    tags: ["pH"],
  },
  {
    id: "wac-03",
    topic: "acids",
    topics: ["acids", "percent"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "A 0.10 M monoprotic acid solution has [H⁺] = 1.0 × 10⁻³ M. Neglecting water autoionization, what percentage of the acid has ionized?",
    answer: 1,
    tolerance: 0.01,
    hints: ["% ionization $= 100\\times [\\mathrm{H^+}]/C_0$."],
    solution:
      "Each HA molecule that ionizes supplies one proton. The fraction ionized is 0.0010/0.10 = 0.010. Expressing it as a percentage gives 1.0%. The remaining acid is about 0.099 M.",
    tags: ["percent ionization"],
    answerUnit: "%",
    requireUnit: false,
  },
  {
    id: "wac-04",
    topic: "acids",
    topics: ["acids", "polyprotic"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "In a solution of a diprotic acid with Kₐ₁ much greater than Kₐ₂ and appreciable first dissociation, why can the second step often be neglected when finding pH?",
    choices: [
      "The second dissociation constant is exactly zero.",
      "The H⁺ from the first step suppresses the second dissociation.",
      "The second step removes all the H⁺ from solution.",
      "The first step changes the ion product of water.",
    ],
    answer: "B",
    hints: ["Le Châtelier: added $\\mathrm{H^+}$ from first step suppresses second dissociation."],
    solution:
      "Large $[\\mathrm{H^+}]$ from the first dissociation drives the second equilibrium back toward $\\mathrm{HA^-}$, so $K_{a2}$ matters little for pH.",
    tags: ["polyprotic"],
  },
  {
    id: "wac-05",
    topic: "acids",
    topics: ["acids", "Kw"],
    difficulty: 2,
    examFocus: "national",
    type: "numeric",
    question: "At $25^\\circ\\mathrm{C}$, $K_w = 1.0\\times10^{-14}$. What is pOH for pure water?",
    answer: 7,
    tolerance: 0.01,
    hints: ["Neutral: $[\\mathrm{H^+}]=[\\mathrm{OH^-}]$."],
    solution:
      "In pure water [H⁺] = [OH⁻]. Their product is 10⁻¹⁴ at 25 °C, so each is 10⁻⁷ M. Taking −log₁₀ of the hydroxide concentration gives **pOH = 7**. At a different temperature the square root step still works with the new Kw.",
    tags: ["Kw"],
  },
  {
    id: "wac-06",
    topic: "acids",
    topics: ["acids", "ICE"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "Find the pH of 0.050 M formic acid at Kₐ = 1.8 × 10⁻⁴. Retain the change in acid concentration if the 5% test fails. Give two decimal places.",
    answer: 2.54,
    tolerance: 0.009,
    hints: [
      "Estimate x as the square root of KₐC. What percent of 0.050 M would ionize?",
      "The estimate gives 6%. Solve x² + Kₐx − KₐC = 0 for the positive root.",
    ],
    solution:
      "The estimate 0.0030 M consumes 6.0% of the initial acid. Solve the full equation $x^2+0.00018x-0.000009=0$. The positive root is 0.002911 M. Taking −log₁₀ gives pH 2.54.",
    tags: ["calculation"],
    commonWrongApproaches:
      "The approximate pH of 2.52 is close, but the estimated depletion exceeds the stated limit.",
  },
  {
    id: "wac-07",
    topic: "acids",
    topics: ["acids", "conjugate"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "If $K_a(\\mathrm{HF}) = 6.8\\times10^{-4}$, what is $K_b$ for $\\mathrm{F^-}$ at $25^\\circ\\mathrm{C}$?",
    choices: [
      "$6.8\\times10^{-4}$",
      "$1.5\\times10^{-4}$",
      "$1.0\\times10^{-14}$",
      "$1.5\\times10^{-11}$",
    ],
    answer: "D",
    hints: ["$K_a K_b = K_w$ for a conjugate pair in water."],
    solution:
      "HF and F⁻ form a conjugate acid–base pair. Multiplying their two equilibrium expressions cancels the fluoride and HF terms, leaving KaKb = Kw. Thus Kb = 10⁻¹⁴/(6.8 × 10⁻⁴) ≈ **1.5 × 10⁻¹¹**.",
    tags: ["conjugate base"],
  },
  {
    id: "wac-08",
    topic: "acids",
    topics: ["acids", "strong-vs-weak"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "A $0.010\\,\\mathrm{M}$ solution of which acid gives the lowest pH (same temperature)?",
    choices: [
      "$\\mathrm{HClO_2}$ ($K_a \\approx 1.1\\times10^{-2}$)",
      "$\\mathrm{CH_3COOH}$ ($K_a \\approx 1.8\\times10^{-5}$)",
      "$\\mathrm{NH_4^+}$ ($K_a \\approx 5.6\\times10^{-10}$)",
      "$\\mathrm{HCN}$ ($K_a \\approx 6.2\\times10^{-10}$)",
    ],
    answer: "A",
    hints: ["Larger $K_a$ means stronger acid and higher $[\\mathrm{H^+}]$ at the same $C$."],
    solution:
      "The starting concentrations are equal, so compare ionization directly. HClO₂ has the largest Ka and produces the highest hydrogen ion concentration. Its pH is the lowest. A small-x approximation would be unreliable here since its Ka is comparable to the formal concentration.",
    tags: ["comparison"],
  },
];
