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
      "Count the outer-shell electrons from one group 14 atom and two group 16 atoms. The uncharged molecule has 4 + 2 × 6 = **16 valence electrons**. The two C=O bonds will account for eight, leaving eight in lone pairs.",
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
      "Carbon is surrounded by eight bonding electrons and has no lone pairs. Assign half of the eight to it. Formal charge = 4 − 0 − 8/2 = 0.",
    tags: ["formal-charge"],
  },
  {
    id: "lv-03",
    topic: "bonding",
    topics: ["bonding", "vsepr"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "The electron-domain geometry of $\\mathrm{NH_3}$ is tetrahedral. What is the **molecular** shape?",
    choices: ["Trigonal pyramidal", "Trigonal planar", "Tetrahedral", "Bent"],
    answer: "A",
    hints: ["Count bonding domains and lone pairs on the central atom."],
    solution:
      "The N has four electron domains. Three point toward H atoms and one contains the lone pair. Describing only the positions of atoms leaves three H atoms in a triangular base and N above it. The molecular shape is **trigonal pyramidal**.",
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
    choices: ["$\\mathrm{H_2O}$", "$\\mathrm{NH_3}$", "$\\mathrm{CH_4}$", "$\\mathrm{CO_2}$"],
    answer: "D",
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
      "In one contributor the three N–O bond orders sum to 2 + 1 + 1 = 4. The three oxygens are equivalent in the hybrid, giving an average of 4/3 per bond.",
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
    choices: [
      "C in $\\mathrm{CH_4}$",
      "N in $\\mathrm{NH_4^+}$",
      "P in $\\mathrm{PF_5}$",
      "O in $\\mathrm{H_2O}$",
    ],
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
    question: "Which molecule has a **nonzero** dipole moment in the gas phase?",
    choices: ["$\\mathrm{CO_2}$", "$\\mathrm{H_2O}$", "$\\mathrm{CH_4}$", "$\\mathrm{BCl_3}$"],
    answer: "B",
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
      "XeF₂ has 8 + 2 × 7 = 22 valence electrons. Two single bonds take four and completing the two fluorine octets takes twelve more. That leaves six on Xe, or **three lone pairs**. With the two bonds they make five electron domains.",
    tags: ["vsepr"],
  },
];
