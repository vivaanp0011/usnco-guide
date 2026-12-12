import type { Problem } from "@/lib/types";

export const conformationProblems: Problem[] = [
  {
    id: "chair-01",
    topic: "organic",
    topics: ["organic", "conformations"],
    difficulty: 2,
    examFocus: "both",
    type: "numeric",
    question: "How many π bonds are in CH₂=CH–C≡N?",
    answer: 3,
    tolerance: 0,
    hints: ["Start with one σ bond for each pair of atoms that are connected."],
    solution:
      "The C=C bond adds one π bond and the C≡N bond adds two more. The single C–C connection contributes none, for a total of three.",
  },
  {
    id: "chair-02",
    topic: "organic",
    topics: ["organic", "conformations"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "Viewing butane along C2–C3, which conformation is lowest in energy?",
    choices: [
      "Methyl groups eclipsed",
      "Methyl groups 60° apart",
      "A methyl group eclipsing H",
      "Methyl groups 180° apart",
    ],
    answer: "D",
    hints: ["First exclude eclipsed conformations, then compare methyl separation."],
    solution:
      "Anti butane is staggered and places the methyl groups farthest apart. The 60° gauche arrangement is also staggered but brings the methyl groups closer.",
  },
  {
    id: "chair-03",
    topic: "organic",
    topics: ["organic", "conformations"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "A substituent is equatorial down in a cyclohexane chair. What is its position in the other chair?",
    choices: ["Axial down", "Equatorial up", "Axial up", "Equatorial down"],
    answer: "A",
    hints: ["The face of the ring is a configurational property."],
    solution:
      "The carbon moves during a flip and the axial and equatorial roles exchange. A group on the down face remains down, giving axial down.",
  },
  {
    id: "chair-04",
    topic: "organic",
    topics: ["organic", "conformations"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "Methyl groups at positions 1, 2 and 4 of cyclohexane point up, down and up respectively. What is the fewest axial methyl groups possible in a chair?",
    answer: 1,
    tolerance: 0,
    hints: [
      "Write the sequence of axial directions at positions 1 through 4.",
      "Count the matches with up, down, up at the specified positions, then flip all the axial directions.",
    ],
    solution:
      "If C1 is axial up, C2 and C4 are axial down. The first two methyl groups are axial and the third is equatorial. Flipping puts only the C4 methyl axial. The minimum is one.",
  },
  {
    id: "chair-05",
    topic: "organic",
    topics: ["organic", "conformations"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "In cis-1,2-disubstituted cyclohexane the axial penalties of X and Y are 7.0 and 19.0 kJ/mol, respectively. Assuming additive penalties and no other interactions, by how many kJ/mol is the favored chair lower in energy?",
    answer: 12,
    tolerance: 0.05,
    answerUnit: "kJ/mol",
    requireUnit: false,
    hints: [
      "Can cis-1,2 place both substituents equatorial?",
      "Compute a separate penalty for each possible chair.",
    ],
    solution:
      "The cis groups use the same face. Adjacent axial directions are opposite, so each chair puts exactly one group axial. With Y equatorial the penalty is 7.0 kJ/mol. The other chair costs 19.0 kJ/mol, a difference of 12.0 kJ/mol.",
  },
];
