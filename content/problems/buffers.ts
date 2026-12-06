import type { Problem } from "@/lib/types";

export const buffersProblems: Problem[] = [
  {
    id: "buf-01",
    topic: "acids",
    topics: ["acids", "buffers"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question: "An effective buffer pair consists of:",
    choices: [
      "Two strong acids",
      "A weak acid and its conjugate base (or weak base and conjugate acid)",
      "A strong acid and strong base at any ratio",
      "A salt only",
    ],
    answer: "B",
    hints: ["Buffers need both proton donor and acceptor forms."],
    solution:
      "Weak acid + conjugate base (or weak base + conjugate acid) resist pH change via shared equilibria.",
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
      "Buffer: $[\\mathrm{HA}]=0.12\\,\\mathrm{M}$, $[\\mathrm{A^-}]=0.18\\,\\mathrm{M}$, $K_a=1.8\\times10^{-5}$. Henderson–Hasselbalch pH (two decimals).",
    answer: 4.92,
    tolerance: 0.05,
    hints: ["$\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\mathrm{A^-}]/[\\mathrm{HA}])$."],
    solution:
      "$\\mathrm{p}K_a = 4.74$; ratio $0.18/0.12 = 1.5$; $\\mathrm{pH} = 4.74 + 0.18 = 4.92$.",
    tags: ["Henderson–Hasselbalch"],
  },
  {
    id: "buf-03",
    topic: "acids",
    topics: ["acids", "capacity"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question: "Buffer capacity is greatest when:",
    choices: [
      "$[\\mathrm{A^-}] \\gg [\\mathrm{HA}]$",
      "$[\\mathrm{HA}] = [\\mathrm{A^-}]$ and both are reasonably large",
      "Only strong acid is present",
      "pH equals $K_w$",
    ],
    answer: "B",
    hints: ["Equal conjugate pair concentrations near $\\mathrm{p}K_a$ maximize resistivity."],
    solution:
      "Maximum buffer capacity occurs near $\\mathrm{p}K_a$ with comparable, sizable concentrations of acid and base forms.",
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
      "Diluting an established acetate buffer tenfold (same ratio acid/base) changes pH mainly by:",
    choices: [
      "Increasing $\\mathrm{p}K_a$",
      "Almost not at all (H–H ratio unchanged)",
      "Lowering pH by exactly 1 unit",
      "Making it a strong acid solution",
    ],
    answer: "B",
    hints: ["Henderson–Hasselbalch depends on the ratio, not absolute concentrations (ideal solution)."],
    solution:
      "If $[\\mathrm{A^-}]/[\\mathrm{HA}]$ stays constant, $\\mathrm{pH}$ is unchanged under the ideal approximation.",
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
      "The carbonic acid / bicarbonate system in blood is important because:",
    choices: [
      "$\\mathrm{CO_2}$ is a strong acid",
      "It couples to respiration and renal regulation of $\\mathrm{HCO_3^-}$",
      "$K_a$ is infinite",
      "It eliminates all buffers",
    ],
    answer: "B",
    hints: ["Open system: $\\mathrm{CO_2}$ partial pressure is physiologically controlled."],
    solution:
      "Blood pH is stabilized by $\\mathrm{CO_2}$/$\\mathrm{HCO_3^-}$ balance, adjusted by breathing and kidneys.",
    tags: ["physiology"],
  },
  {
    id: "buf-06",
    topic: "acids",
    topics: ["acids", "calculation"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "Mix $50.\\,\\mathrm{mL}$ of $0.20\\,\\mathrm{M}$ acetic acid with $50.\\,\\mathrm{mL}$ of $0.12\\,\\mathrm{M}$ $\\mathrm{NaOH}$ ($K_a=1.8\\times10^{-5}$). Final pH after reaction (two decimals).",
    answer: 4.92,
    tolerance: 0.08,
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
      "A buffer prepared from an acid with $\\mathrm{p}K_a = 9.25$ is most effective near pH:",
    choices: ["7.0", "9.25", "14", "4.0"],
    answer: "B",
    hints: ["Buffers work best within about ±1 unit of $\\mathrm{p}K_a$."],
    solution: "Maximum resistivity is centered at $\\mathrm{pH} \\approx \\mathrm{p}K_a = 9.25$.",
    tags: ["range"],
  },
  {
    id: "buf-08",
    topic: "acids",
    topics: ["acids", "common-ion"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Adding solid $\\mathrm{NaA}$ to a solution of weak HA (same anion) will:",
    choices: [
      "Lower pH by increasing $[\\mathrm{H^+}]$",
      "Raise pH (suppress HA ionization)",
      "Have no effect on ionization",
      "Convert HA to strong acid",
    ],
    answer: "B",
    hints: ["Common-ion effect shifts HA dissociation left (Le Châtelier)."],
    solution:
      "Higher $[\\mathrm{A^-}]$ drives $\\mathrm{HA \\rightleftharpoons H^+ + A^-}$ left, lowering $[\\mathrm{H^+}]$ and raising pH.",
    tags: ["common ion"],
  },
];