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
      "For a pure substance, which usually increases $\\Delta S^\\circ$ when going from solid → liquid → gas at 1 bar?",
    choices: [
      "Decreases each step",
      "Increases each step",
      "Unchanged",
      "Increases only for gases",
    ],
    answer: "B",
    hints: ["Greater dispersal of matter and energy raises $S$."],
    solution:
      "Melting and vaporization increase randomness and accessible microstates, so $S$ increases along solid → liquid → gas.",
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
    tolerance: 0.5,
    hints: ["$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$; keep units consistent in kJ."],
    solution:
      "$\\Delta G^\\circ = -110 - (298)(-0.200) = -110 + 59.6 = -50.4\\,\\mathrm{kJ\\,mol^{-1}}$.",
    tags: ["Gibbs"],
  },
  {
    id: "thm-03",
    topic: "thermo",
    topics: ["thermo", "spontaneity"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "At fixed $T$ and $P$, a reaction is spontaneous in the forward direction when:",
    choices: [
      "$\\Delta H < 0$ only",
      "$\\Delta S > 0$ only",
      "$\\Delta G < 0$",
      "$K < 1$",
    ],
    answer: "C",
    hints: ["Spontaneity at constant $T,P$ is tied to $\\Delta G$, not $\\Delta H$ alone."],
    solution:
      "Forward spontaneity requires $\\Delta G < 0$ at the stated conditions. $K<1$ means products not favored at standard states.",
    tags: ["spontaneity"],
  },
  {
    id: "thm-04",
    topic: "thermo",
    topics: ["thermo", "temperature"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "A reaction has $\\Delta H^\\circ > 0$ and $\\Delta S^\\circ > 0$. It becomes product-favored at:",
    choices: [
      "Low $T$ only",
      "High $T$ only",
      "All $T$",
      "No $T$",
    ],
    answer: "B",
    hints: ["$\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$; entropy term dominates at high $T$."],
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
    question: "The standard entropy $S^\\circ$ of a perfect crystal at $0\\,\\mathrm{K}$ is taken as:",
    choices: ["$1\\,\\mathrm{J\\,mol^{-1}\\,K^{-1}}$", "$0$", "$R$", "Undefined"],
    answer: "B",
    hints: ["Third law reference state."],
    solution: "By convention, $S^\\circ \\rightarrow 0$ as $T \\rightarrow 0\\,\\mathrm{K}$ for a perfect crystalline solid.",
    tags: ["third law"],
  },
  {
    id: "thm-06",
    topic: "thermo",
    topics: ["thermo", "delta-G-K"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "At $298\\,\\mathrm{K}$, $\\Delta G^\\circ = -5.70\\,\\mathrm{kJ\\,mol^{-1}}$. Compute $K$ (dimensionless, two significant figures as 10 raised to the answer). Give $\\log_{10} K$.",
    answer: 1,
    tolerance: 0.1,
    hints: ["$\\Delta G^\\circ = -RT\\ln K$; $\\log_{10} K = -\\Delta G^\\circ/(2.303 RT)$ with $\\Delta G$ in J."],
    solution:
      "$\\ln K = -(-5700)/(8.314)(298) \\approx 2.30$, so $K \\approx 10$ and $\\log_{10} K \\approx 1.0$.",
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
      "Water freezing at $0^\\circ\\mathrm{C}$ and 1 atm is spontaneous below $0^\\circ\\mathrm{C}$ even though $\\Delta H < 0$ and $\\Delta S < 0$ because:",
    choices: [
      "$\\Delta G < 0$ when $T < T_{\\mathrm{eq}}$ for the phase change",
      "$\\Delta G > 0$ always",
      "Entropy always increases for liquids",
      "$K$ is infinite",
    ],
    answer: "A",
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
      "$\\Delta H^\\circ < 0$, $\\Delta S^\\circ < 0$",
      "$\\Delta H^\\circ > 0$, $\\Delta S^\\circ < 0$",
      "$\\Delta H^\\circ < 0$, $\\Delta S^\\circ > 0$",
      "$\\Delta H^\\circ > 0$, $\\Delta S^\\circ > 0$",
    ],
    answer: "C",
    hints: ["Both enthalpy and entropy contributions favor negative $\\Delta G$."],
    solution:
      "Exothermic ($\\Delta H < 0$) and entropy-increasing ($\\Delta S > 0$) give $\\Delta G < 0$ at every $T$.",
    tags: ["signs"],
  },
];