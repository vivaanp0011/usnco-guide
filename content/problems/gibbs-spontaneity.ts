import type { Problem } from "@/lib/types";

export const gibbsSpontaneityProblems: Problem[] = [
  {
    id: "thm-01",
    topic: "thermo",
    topics: ["thermo", "entropy"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "As a typical substance melts and then vaporizes at its transition temperatures under 1 bar, how does its molar entropy change?",
    choices: [
      "Decreases each step",
      "Increases each step",
      "Unchanged",
      "Increases only for gases",
    ],
    answer: "B",
    hints: ["Greater dispersal of matter and energy raises $S$."],
    solution:
      "At equilibrium each phase change has ΔS = ΔHtransition/T. Both fusion and vaporization absorb heat, so each increases molar entropy.",
    tags: ["entropy"],
  },
  {
    id: "thm-02",
    topic: "thermo",
    topics: ["thermo", "gibbs"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "At $298\\,\\mathrm{K}$, $\\Delta H^\\circ = -110\\,\\mathrm{kJ\\,mol^{-1}}$ and $\\Delta S^\\circ = -0.200\\,\\mathrm{kJ\\,mol^{-1}\\,K^{-1}}$. Compute $\\Delta G^\\circ$ in $\\mathrm{kJ\\,mol^{-1}}$.",
    answer: -50.4,
    tolerance: 0.06,
    hints: [
      "$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$; keep units consistent in kJ.",
    ],
    solution:
      "Here the entropy decreases, so −TΔS° is positive. The entropy term is −298 × (−0.200) = +59.6 kJ/mol. Adding that to ΔH° gives ΔG° = −110 + 59.6 = **−50.4 kJ/mol**. Both energy terms already use kJ.",
    tags: ["Gibbs"],
    answerUnit: "kJ/mol",
    requireUnit: false,
  },
  {
    id: "thm-03",
    topic: "thermo",
    topics: ["thermo", "spontaneity"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question: "At fixed $T$ and $P$, a reaction is spontaneous in the forward direction when:",
    choices: ["$\\Delta G < 0$", "$\\Delta S > 0$ only", "$\\Delta H < 0$ only", "$K < 1$"],
    answer: "A",
    hints: ["Spontaneity at constant $T,P$ is tied to $\\Delta G$, not $\\Delta H$ alone."],
    solution:
      "Forward spontaneity requires $\\Delta G < 0$ at the stated conditions. $K<1$ means products not favored at standard states.",
    tags: ["spontaneity"],
  },
  {
    id: "thm-04",
    topic: "thermo",
    topics: ["thermo", "temperature"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A reaction has $\\Delta H^\\circ > 0$ and $\\Delta S^\\circ > 0$. It becomes product-favored at:",
    choices: ["Low $T$ only", "All $T$", "High $T$ only", "No $T$"],
    answer: "C",
    hints: [
      "$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$; entropy term dominates at high $T$.",
    ],
    solution:
      "Positive $\\Delta S^\\circ$ makes $-T\\Delta S^\\circ$ more negative as $T$ increases, so high $T$ favors spontaneity.",
    tags: ["temperature dependence"],
  },
  {
    id: "thm-05",
    topic: "thermo",
    topics: ["thermo", "third-law"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "The standard entropy $S^\\circ$ of a perfect crystal at $0\\,\\mathrm{K}$ is taken as:",
    choices: ["$1\\,\\mathrm{J\\,mol^{-1}\\,K^{-1}}$", "Undefined", "$R$", "$0$"],
    answer: "D",
    hints: ["Third law reference state."],
    solution:
      "By convention, $S^\\circ \\rightarrow 0$ as $T \\rightarrow 0\\,\\mathrm{K}$ for a perfect crystalline solid.",
    tags: ["third law"],
  },
  {
    id: "thm-06",
    topic: "thermo",
    topics: ["thermo", "delta-G-K"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "At 298 K, ΔG° = −5.70 kJ/mol. Calculate log₁₀ K to two significant figures. Use R = 8.314 J mol⁻¹ K⁻¹.",
    answer: 1,
    tolerance: 0.01,
    hints: [
      "$\\Delta G^\\circ = -RT\\ln K$; $\\log_{10} K = -\\Delta G^\\circ/(2.303 RT)$ with $\\Delta G$ in J.",
    ],
    solution:
      "Convert to joules. The natural logarithm is 5700/(8.314 × 298) = 2.30. Divide by ln(10) to get log₁₀ K = 1.0, corresponding to K ≈ 10.",
    tags: ["equilibrium link"],
  },
  {
    id: "thm-07",
    topic: "thermo",
    topics: ["thermo", "freezing"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For freezing water at 1 atm, ΔH and ΔS are both negative. Why is freezing thermodynamically favored just below 0 °C?",
    choices: [
      "The entropy of the water increases when it freezes.",
      "The magnitude of ΔH is smaller than T|ΔS|, making ΔG negative.",
      "Both terms in ΔH − TΔS are negative.",
      "The magnitude of ΔH exceeds T|ΔS|, making ΔG negative.",
    ],
    answer: "D",
    hints: ["At equilibrium between ice and liquid, $\\Delta G = 0$ at $273\\,\\mathrm{K}$."],
    solution:
      "Below the freezing point, the exothermic step ($\\Delta H < 0$) outweighs the unfavorable $\\Delta S$ term so $\\Delta G < 0$ for freezing.",
    tags: ["phases"],
  },
  {
    id: "thm-08",
    topic: "thermo",
    topics: ["thermo", "bond"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Which sign combination guarantees $\\Delta G^\\circ < 0$ at all temperatures (assuming constant signs)?",
    choices: [
      "$\\Delta H^\\circ < 0$, $\\Delta S^\\circ > 0$",
      "$\\Delta H^\\circ > 0$, $\\Delta S^\\circ < 0$",
      "$\\Delta H^\\circ < 0$, $\\Delta S^\\circ < 0$",
      "$\\Delta H^\\circ > 0$, $\\Delta S^\\circ > 0$",
    ],
    answer: "A",
    hints: ["Both enthalpy and entropy contributions favor negative $\\Delta G$."],
    solution:
      "Exothermic ($\\Delta H < 0$) and entropy-increasing ($\\Delta S > 0$) give $\\Delta G < 0$ at every $T$.",
    tags: ["signs"],
  },
];
