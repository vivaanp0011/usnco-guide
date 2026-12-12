import type { Problem } from "@/lib/types";

export const coordinationChemistryProblems: Problem[] = [
  {
    id: "cc-01",
    topic: "bonding",
    topics: ["bonding", "coordination-chemistry"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question:
      "What is the oxidation state of chromium in [Cr(NH₃)₄Cl₂]Cl? Enter the signed integer.",
    answer: 3,
    tolerance: 0,
    hints: ["The isolated complex balances one outer chloride ion."],
    solution:
      "The bracketed species has charge +1. Ammonia is neutral, and the two coordinated chloride ligands contribute −2, so x − 2 = +1. Chromium is +3.",
  },
  {
    id: "cc-02",
    topic: "bonding",
    topics: ["bonding", "coordination-chemistry"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "One hexadentate EDTA ligand binds a metal through all its donor atoms. No other ligand is present. What is the coordination number?",
    choices: ["1", "2", "4", "6"],
    answer: "D",
    hints: ["Count atoms bonded directly to the metal."],
    solution:
      "One ligand can provide many electron pairs from different atoms. Hexadentate means six distinct donors bind, making the coordination number six.",
  },
  {
    id: "cc-03",
    topic: "bonding",
    topics: ["bonding", "coordination-chemistry"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "For an octahedral d⁴ complex, how many unpaired electrons are there in the weak-field and strong-field limits, respectively?",
    choices: ["2 and 4", "4 and 2", "4 and 0", "2 and 0"],
    answer: "B",
    hints: ["Fill one electron in each lower orbital before deciding where to place the fourth."],
    solution:
      "Weak field gives three singly occupied lower orbitals and one singly occupied upper orbital. Strong field pairs the fourth electron in the lower set, leaving two unpaired.",
  },
  {
    id: "cc-04",
    topic: "bonding",
    topics: ["bonding", "coordination-chemistry"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "An octahedral complex has formula MA₄B₂, where A and B are distinct monodentate ligands. Count only geometric isomers. How many are there?",
    answer: 2,
    tolerance: 0,
    hints: ["Fix one B ligand and compare the angles available for the other B ligand."],
    solution:
      "The B ligands can be separated by 90° (cis) or 180° (trans). The four possible 90° choices are related by rotation about the first metal–B bond.",
  },
  {
    id: "cc-05",
    topic: "bonding",
    topics: ["bonding", "coordination-chemistry"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "An octahedral d⁴ ion has Δₒ = 230 kJ/mol and a pairing cost P = 180 kJ/mol. In the simple crystal field model, calculate E(low spin) − E(high spin) in kJ/mol.",
    answer: -50,
    tolerance: 1,
    answerUnit: "kJ/mol",
    requireUnit: false,
    hints: [
      "For high spin put one electron in each of the three lower orbitals and one in the upper set.",
      "In low spin the fourth electron moves down one splitting and creates one new pair.",
    ],
    solution:
      "High spin puts three electrons in the lower set and one in the upper. Their energy is −0.6Δₒ with no pairing. Low spin puts four in the lower set for −1.6Δₒ + P. The difference is −Δₒ + P = −230 + 180 = **−50 kJ/mol**. The negative sign favors low spin.",
  },
];
