import type { Problem } from "@/lib/types";

export const lewisVseprProblems: Problem[] = [
  {
    id: "lv-01",
    topic: "bonding",
    topics: ["bonding", "lewis"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "What is the total number of valence electrons to distribute in the Lewis structure for $\\mathrm{CO_2}$?",
    choices: ["8", "16", "22", "32"],
    answer: "B",
    hints: ["Count valence electrons from the neutral atoms before bonding."],
    solution:
      "C contributes 4, each O contributes 6: $4 + 6 + 6 = 16$ valence electrons.",
    tags: ["lewis"],
  },
  {
    id: "lv-02",
    topic: "bonding",
    topics: ["bonding", "formal-charge"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "For the structure $\\mathrm{O{=}C{=}O}$ with lone pairs only on oxygen, what is the formal charge on carbon?",
    choices: ["$-2$", "$-1$", "$0$", "$+1$"],
    answer: "C",
    hints: ["Formal charge = valence electrons − lone − $\\tfrac{1}{2}$ bonding electrons."],
    solution:
      "C has 4 valence electrons, 0 lone pairs, 4 bonding electrons shared: $4 - 0 - 4 = 0$.",
    tags: ["formal-charge"],
  },
  {
    id: "lv-03",
    topic: "bonding",
    topics: ["bonding", "vsepr"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "The electron-domain geometry of $\\mathrm{NH_3}$ is tetrahedral. What is the **molecular** shape?",
    choices: ["Tetrahedral", "Trigonal planar", "Trigonal pyramidal", "Bent"],
    answer: "C",
    hints: ["Count bonding domains and lone pairs on the central atom."],
    solution:
      "N has three bond pairs and one lone pair: molecular shape is trigonal pyramidal.",
    tags: ["vsepr"],
  },
  {
    id: "lv-04",
    topic: "bonding",
    topics: ["bonding", "vsepr"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which species is **linear** at the central atom?",
    choices: ["$\\mathrm{H_2O}$", "$\\mathrm{CO_2}$", "$\\mathrm{CH_4}$", "$\\mathrm{NH_3}$"],
    answer: "B",
    hints: ["Two electron domains around carbon in $\\mathrm{CO_2}$ with no lone pairs on C."],
    solution:
      "$\\mathrm{CO_2}$ has two bonding domains on carbon and zero lone pairs → linear. Water and ammonia have lone pairs; methane is tetrahedral.",
    tags: ["vsepr"],
  },
  {
    id: "lv-05",
    topic: "bonding",
    topics: ["bonding", "resonance"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "For $\\mathrm{NO_3^-}$, resonance structures show a double bond on each oxygen in turn. What is the N–O bond order (average)?",
    choices: ["1", "1.33", "1.5", "2"],
    answer: "B",
    hints: ["Three equivalent resonance forms share one double bond among three N–O links."],
    solution:
      "Total of 4 N–O bonds across three resonance structures → average bond order $4/3 \\approx 1.33$.",
    tags: ["resonance"],
  },
  {
    id: "lv-06",
    topic: "bonding",
    topics: ["bonding", "octet"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which central atom can exceed an octet in a common Lewis structure?",
    choices: ["C in $\\mathrm{CH_4}$", "N in $\\mathrm{NH_4^+}$", "P in $\\mathrm{PF_5}$", "O in $\\mathrm{H_2O}$"],
    answer: "C",
    hints: ["Period 3 and below can use $d$ orbitals in expanded octets."],
    solution:
      "$\\mathrm{PF_5}$ has five bonds to phosphorus (10 electrons in valence shell). First-row elements obey the octet rule in typical USNCO items.",
    tags: ["octet"],
  },
  {
    id: "lv-07",
    topic: "bonding",
    topics: ["bonding", "polarity"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Which molecule has a **nonzero** dipole moment in the gas phase?",
    choices: ["$\\mathrm{CO_2}$", "$\\mathrm{BCl_3}$", "$\\mathrm{CH_4}$", "$\\mathrm{H_2O}$"],
    answer: "D",
    hints: ["Symmetric shapes can cancel bond dipoles."],
    solution:
      "$\\mathrm{H_2O}$ is bent with polar O–H bonds; $\\mathrm{CO_2}$, $\\mathrm{BCl_3}$, and $\\mathrm{CH_4}$ have symmetric geometries that cancel dipoles.",
    tags: ["polarity"],
  },
  {
    id: "lv-08",
    topic: "bonding",
    topics: ["bonding", "vsepr"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "How many lone pairs are on the central atom of $\\mathrm{XeF_2}$ in the common VSEPR prediction?",
    answer: 3,
    tolerance: 0,
    hints: [
      "Xe has 8 valence electrons; two are used in bonds to F.",
      "Place remaining electrons as lone pairs on Xe.",
    ],
    solution:
      "Xe contributes 8 electrons, 2 used in bonds → 6 as three lone pairs on xenon.",
    tags: ["vsepr"],
  },
];