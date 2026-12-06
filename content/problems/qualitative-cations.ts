import type { Problem } from "@/lib/types";

export const qualitativeCationsProblems: Problem[] = [
  {
    id: "qc-01",
    topic: "descriptive",
    topics: ["descriptive", "qualitative"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A flame test gives an intense **yellow** color. Which ion is most consistent with this observation?",
    choices: ["$\\mathrm{K^+}$", "$\\mathrm{Na^+}$", "$\\mathrm{Ca^{2+}}$", "$\\mathrm{Cu^{2+}}$"],
    answer: "B",
    hints: ["Sodium’s persistent yellow is a classic flame-test clue."],
    solution:
      "$\\mathrm{Na^+}$ produces the characteristic yellow (590 nm region); potassium is lilac, calcium brick red, copper green.",
    tags: ["flame-test"],
  },
  {
    id: "qc-02",
    topic: "descriptive",
    topics: ["descriptive", "solubility"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Adding aqueous $\\mathrm{NaCl}$ to a solution gives a **white precipitate** that does not dissolve in excess $\\mathrm{NH_3}$. Which cation is most likely present?",
    choices: ["$\\mathrm{Ag^+}$", "$\\mathrm{Pb^{2+}}$", "$\\mathrm{Fe^{3+}}$", "$\\mathrm{K^+}$"],
    answer: "A",
    hints: ["$\\mathrm{AgCl(s)}$ is insoluble; $\\mathrm{PbCl_2}$ is somewhat soluble in hot water."],
    solution:
      "$\\mathrm{Ag^+}$ forms $\\mathrm{AgCl(s)}$; unlike $\\mathrm{[Ag(NH_3)_2]^+}$, it does not redissolve in dilute ammonia.",
    tags: ["precipitation"],
  },
  {
    id: "qc-03",
    topic: "descriptive",
    topics: ["descriptive", "periodic"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which alkali metal reacts **most vigorously** with cold water?",
    choices: ["Li", "Na", "K", "Cs"],
    answer: "D",
    hints: ["Down Group 1, ionization energy decreases and reactivity increases."],
    solution:
      "Cesium reacts explosively with water; reactivity increases Li < Na < K < Cs.",
    tags: ["reactivity"],
  },
  {
    id: "qc-04",
    topic: "descriptive",
    topics: ["descriptive", "qualitative"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Dilute $\\mathrm{HCl}$ is added to an unknown nitrate; a white precipitate forms that redissolves when the mixture is heated. Which ion fits?",
    choices: ["$\\mathrm{Ag^+}$", "$\\mathrm{Hg_2^{2+}}$", "$\\mathrm{Pb^{2+}}$", "$\\mathrm{Ba^{2+}}$"],
    answer: "C",
    hints: ["$\\mathrm{PbCl_2}$ solubility increases with temperature."],
    solution:
      "$\\mathrm{Pb^{2+}}$ gives $\\mathrm{PbCl_2(s)}$ which is more soluble in hot water; silver chloride does not redissolve on heating.",
    tags: ["halide-test"],
  },
  {
    id: "qc-05",
    topic: "descriptive",
    topics: ["descriptive", "ammonia"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Excess aqueous ammonia added to $\\mathrm{Cu^{2+}}$ gives, in order of appearance:",
    choices: [
      "Blue solution only",
      "Light blue precipitate then deep blue solution",
      "Green gas evolution",
      "Black metallic copper immediately",
    ],
    answer: "B",
    hints: ["$\\mathrm{Cu(OH)_2}$ forms first; ammonia ligands form $\\mathrm{[Cu(NH_3)_4]^{2+}}$."],
    solution:
      "Copper(II) forms a basic precipitate that dissolves as tetraamminecopper(II), intense blue.",
    tags: ["complex-ion"],
  },
  {
    id: "qc-06",
    topic: "descriptive",
    topics: ["descriptive", "solubility"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which compound is **insoluble** in water?",
    choices: ["$\\mathrm{KNO_3}$", "$\\mathrm{NH_4Cl}$", "$\\mathrm{BaSO_4}$", "$\\mathrm{Na_2CO_3}$"],
    answer: "C",
    hints: ["Sulfates of barium are among common insoluble sulfates."],
    solution:
      "Most alkali and ammonium salts are soluble; $\\mathrm{BaSO_4}$ is exceptionally insoluble.",
    tags: ["solubility-rules"],
  },
  {
    id: "qc-07",
    topic: "descriptive",
    topics: ["descriptive", "qualitative"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "Hydrogen sulfide gas passed through acidic solutions selectively precipitates Group II sulfides. At low $[\\mathrm{S^{2-}}]$, which ion is **most likely** to precipitate first as the sulfide?",
    choices: ["$\\mathrm{Mn^{2+}}$", "$\\mathrm{Fe^{2+}}$", "$\\mathrm{Cu^{2+}}$", "$\\mathrm{Mg^{2+}}$"],
    answer: "C",
    hints: ["Lower $K_{\\mathrm{sp}}$ metal sulfides form at lower sulfide activity."],
    solution:
      "Copper(II) sulfide has a very small $K_{\\mathrm{sp}}$ and precipitates under mild $H_2S$ conditions; manganese and magnesium remain dissolved in acidic media.",
    tags: ["group-analysis"],
  },
  {
    id: "qc-08",
    topic: "descriptive",
    topics: ["descriptive", "periodic"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Adding zinc metal to aqueous $\\mathrm{Cu^{2+}}$ produces copper metal and colorless $\\mathrm{Zn^{2+}}$. This illustrates:",
    choices: [
      "Copper is a better reducing agent than zinc",
      "Zinc is more easily oxidized than copper",
      "The reaction is nonredox",
      "Zinc reduces water only",
    ],
    answer: "B",
    hints: ["More active metal displaces less active metal ion."],
    solution:
      "Zinc is oxidized while copper ions are reduced; zinc lies above copper in activity, so zinc is more easily oxidized.",
    tags: ["activity"],
  },
];