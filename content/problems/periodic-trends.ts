import type { Problem } from "@/lib/types";

export const periodicTrendsProblems: Problem[] = [
  {
    id: "pt-01",
    title: "Which atom has the largest atomic radius?",
    topic: "atomic",
    topics: ["atomic", "radius"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which atom has the **largest** atomic radius?",
    choices: ["Na", "Mg", "Al", "Si"],
    answer: "A",
    hints: ["Radius **decreases** across a period (same $n$, increasing $Z_{\\mathrm{eff}}$)."],
    solution:
      "All are period 3. Nuclear charge increases left to right, so Na (leftmost) is largest.",
    tags: ["radius"],
  },
  {
    id: "pt-02",
    title: "Which bond is most polar (largest electronegativity difference)?",
    topic: "atomic",
    topics: ["atomic", "ionization"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which element has the **highest** first ionization energy?",
    choices: ["K", "Ca", "Ga", "Ge"],
    answer: "D",
    hints: [
      "IE generally **increases** across a period and **decreases** down a group.",
    ],
    solution:
      "Among these period-4 elements, Ge is farthest right (highest $Z_{\\mathrm{eff}}$ in the set) → highest IE.",
    tags: ["IE"],
  },
  {
    id: "pt-03",
    title: "Which bond is most polar (largest electronegativity difference)?",
    topic: "atomic",
    topics: ["atomic", "electronegativity"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Which bond is most **polar** (largest electronegativity difference)?",
    choices: ["C–H", "C–O", "O–H", "C–C"],
    answer: "C",
    hints: ["Compare $| \\chi_A - \\chi_B |$ using periodic trends (O most electronegative here)."],
    solution:
      "O–H has the largest $\\Delta \\chi$ among the choices (O and H vs. C partners).",
    tags: ["EN"],
  },
  {
    id: "pt-04",
    title: "Which species is smallest?",
    topic: "atomic",
    topics: ["atomic", "ions"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "Which species is **smallest**?",
    choices: ["$\\mathrm{Na^+}$", "$\\mathrm{Mg^{2+}}$", "$\\mathrm{Ne}$", "$\\mathrm{F^-}$"],
    answer: "B",
    hints: [
      "Cations shrink vs. neutral; compare isoelectronic $10e^-$ species ($\\mathrm{Ne}$, $\\mathrm{F^-}$, $\\mathrm{Na^+}$, $\\mathrm{Mg^{2+}}$).",
    ],
    solution:
      "$\\mathrm{Mg^{2+}}$ and $\\mathrm{Na^+}$ are isoelectronic with $\\mathrm{Ne}$; higher nuclear charge pulls electrons tighter → $\\mathrm{Mg^{2+}}$ is smallest in the set.",
    tags: ["ionic radius"],
  },
  {
    id: "pt-05",
    title: "Why is the second ionization energy of sodium much larger than the fi…",
    topic: "atomic",
    topics: ["atomic", "ionization"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Why is the **second** ionization energy of sodium much larger than the first?",
    choices: [
      "The second electron is farther from the nucleus",
      "The second electron is removed from a filled inner shell ($n=2$)",
      "Sodium has a half-filled subshell after the first ionization",
      "Second ionization always doubles the first by definition",
    ],
    answer: "B",
    hints: [
      "Na$^+$ is $1s^2 2s^2 2p^6$ — removing another electron means breaking into the core.",
    ],
    solution:
      "After $\\mathrm{Na \\rightarrow Na^+ + e^-}$, the next electron occupies a much more tightly bound core orbital → a large IE jump.",
    tags: ["IE"],
  },
  {
    id: "pt-06",
    title: "Atomic radius increases most noticeably when you:",
    topic: "atomic",
    topics: ["atomic", "radius"],
    difficulty: 2,
    examFocus: "foundations",
    type: "mc",
    question: "Atomic radius **increases** most noticeably when you:",
    choices: [
      "Move one element to the **right** in the same period",
      "Move one element **down** a group",
      "Remove an electron to form a cation",
      "Increase effective nuclear charge at fixed $n$",
    ],
    answer: "B",
    hints: ["New principal quantum number $n$ adds a shell."],
    solution:
      "Going **down** a group adds a principal shell → largest step in size among these options.",
    tags: ["radius"],
  },
  {
    id: "pt-07",
    title: "Which list is ordered by increasing metallic character?",
    topic: "atomic",
    topics: ["atomic", "metallic"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "Which list is ordered by **increasing** metallic character?",
    choices: [
      "Si, Al, Mg",
      "F, O, N",
      "K, Na, Li",
      "Mg, Al, Si",
    ],
    answer: "A",
    hints: [
      "Metallic character increases **down** a group and toward the **left** of a period.",
    ],
    solution:
      "Across period 3, metallic character decreases Si → Al → Mg. The list Si, Al, Mg therefore **increases** in metallic character.",
    tags: ["metallic"],
  },
  {
    id: "pt-08",
    title: "Chlorine has a more exothermic electron affinity than fluorine. The b…",
    topic: "atomic",
    topics: ["atomic", "electron-affinity"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Chlorine has a **more exothermic** electron affinity than fluorine. The best explanation is:",
    choices: [
      "Fluorine is less electronegative than chlorine",
      "Added electrons in $\\mathrm{F^-}$ experience unusually strong repulsion in a compact $2p$ shell",
      "Chlorine has a smaller atomic radius than fluorine",
      "Electron affinity always increases down a halogen group",
    ],
    answer: "B",
    hints: [
      "Small $n$ for F means tight $2p$; adding an electron packs charge into a small volume.",
    ],
    solution:
      "Fluorine's small size causes strong electron–electron repulsion in $\\mathrm{F^-}$, making its EA slightly less exothermic than chlorine's despite higher $\\chi$.",
    tags: ["EA"],
  },
];