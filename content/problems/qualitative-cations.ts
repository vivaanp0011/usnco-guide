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
    choices: ["$\\mathrm{K^+}$", "$\\mathrm{Ca^{2+}}$", "$\\mathrm{Na^+}$", "$\\mathrm{Cu^{2+}}$"],
    answer: "C",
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
      "Adding chloride to a solution gives a white precipitate. The solid dissolves in excess aqueous ammonia. Which cation best fits both observations?",
    choices: ["$\\mathrm{Ag^+}$", "$\\mathrm{Pb^{2+}}$", "$\\mathrm{Fe^{3+}}$", "$\\mathrm{K^+}$"],
    answer: "A",
    hints: [
      "Which possible metal chlorides are white solids?",
      "Look for a cation that forms a stable soluble ammine complex.",
    ],
    solution:
      "AgCl is a white solid. Ammonia binds free Ag⁺ as [Ag(NH₃)₂]⁺. Removing free Ag⁺ favors more dissolution, so AgCl clears in excess ammonia.",
    tags: ["precipitation"],
    commonWrongApproaches: "PbCl₂ is also white. Use the second observation to distinguish them.",
  },
  {
    id: "qc-03",
    topic: "descriptive",
    topics: ["descriptive", "periodic"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Among the listed alkali metals, which has the lowest first ionization energy and generally shows the greatest reactivity with water?",
    choices: ["Li", "Na", "K", "Cs"],
    answer: "D",
    hints: ["Compare the shells occupied by the single valence electrons."],
    solution:
      "The valence electron in Cs occupies 6s, farther out and more shielded than the 2s, 3s and 4s electrons in Li, Na and K. It is the easiest of these four to remove. This agrees with the observed trend in reactivity down the group.",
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
    choices: [
      "$\\mathrm{Ag^+}$",
      "$\\mathrm{Pb^{2+}}$",
      "$\\mathrm{Hg_2^{2+}}$",
      "$\\mathrm{Ba^{2+}}$",
    ],
    answer: "B",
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
      "Aqueous ammonia is added gradually to an ordinary copper(II) sulfate solution and then in excess. Which sequence is expected?",
    choices: [
      "A blue solid forms and remains in excess ammonia.",
      "A white solid forms, then dissolves to give a colorless solution.",
      "A pale blue solid forms, then dissolves to give a deep blue solution.",
      "The solution stays pale blue with no solid at any point.",
    ],
    answer: "C",
    hints: ["Ammonia can act as both a weak base and a ligand."],
    solution:
      "Some ammonia forms hydroxide in water. Copper(II) hydroxide precipitates first. Excess ammonia binds Cu²⁺ strongly, lowering its free concentration and driving the precipitate back into solution as a deep blue ammine complex.",
    tags: ["complex-ion"],
  },
  {
    id: "qc-06",
    topic: "descriptive",
    topics: ["descriptive", "solubility"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which salt is only sparingly soluble in water at room temperature?",
    choices: [
      "$\\mathrm{KNO_3}$",
      "$\\mathrm{NH_4Cl}$",
      "$\\mathrm{Na_2CO_3}$",
      "$\\mathrm{BaSO_4}$",
    ],
    answer: "D",
    hints: ["Sulfates of barium are among common insoluble sulfates."],
    solution:
      "KNO₃ and Na₂CO₃ contain alkali metal ions and NH₄Cl is an ammonium salt. All three are soluble by the usual rules. **BaSO₄** is an important exception to the general solubility of sulfates. Its small Ksp limits how much dissolves.",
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
      "Equal, dilute concentrations of the following metal ions are present. As free sulfide concentration rises from zero in an acidic solution, which sulfide precipitates first? Assume the metal ions remain free until precipitation.",
    choices: [
      "$\\mathrm{Mn^{2+}}$",
      "$\\mathrm{Cu^{2+}}$",
      "$\\mathrm{Fe^{2+}}$",
      "$\\mathrm{Mg^{2+}}$",
    ],
    answer: "B",
    hints: ["Lower $K_{\\mathrm{sp}}$ metal sulfides form at lower sulfide activity."],
    solution:
      "For a 1:1 salt MS, the threshold is [S²⁻] = Ksp/[M²⁺]. At equal metal concentrations the smallest Ksp wins. CuS is exceptionally insoluble, so Cu²⁺ precipitates at the lowest sulfide concentration.",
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
      "Zinc metal in a copper(II) solution produces copper metal and Zn²⁺. Which comparison follows from the observed electron transfer?",
    choices: [
      "Zn(s) is a stronger reducing agent than Cu(s) under these conditions.",
      "Cu(s) is a stronger reducing agent than Zn(s) under these conditions.",
      "Zn²⁺ is the oxidizing agent in the forward reaction.",
      "Cu²⁺ loses electrons to form Cu(s).",
    ],
    answer: "A",
    hints: ["More active metal displaces less active metal ion."],
    solution:
      "Zinc loses two electrons. Copper(II) accepts them. Under these conditions the metal that donates electrons to the other metal’s ions is the stronger reducing agent.",
    tags: ["activity"],
  },
];
