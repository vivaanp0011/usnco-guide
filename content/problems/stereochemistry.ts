import type { Problem } from "@/lib/types";

export const stereochemistryProblems: Problem[] = [
  {
    id: "st-01",
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "Which structure contains a tetrahedral carbon bonded to four different substituents?",
    choices: ["CH₃CH(OH)CH₃", "CH₃CH(OH)CH₂CH₃", "(CH₃)₃CCl", "HOCH₂CH₂OH"],
    answer: "B",
    hints: ["Count distinct groups, following the chain beyond the first carbon."],
    solution:
      "In butan-2-ol the carbon bearing OH also has H, CH₃ and CH₂CH₃. In the other choices at least two groups on each possible carbon are identical.",
  },
  {
    id: "st-02",
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "Which substituent has the highest priority at a stereocenter under the usual Cahn–Ingold–Prelog rules?",
    choices: ["–CH₂OH", "–CH₂CH₃", "–CHO", "–CO₂H"],
    answer: "D",
    hints: ["All directly attached atoms are C. Count a double bond twice in the next list."],
    solution:
      "The next layers are O,H,H for –CH₂OH, C,H,H for –CH₂CH₃, O,O,H for –CHO and O,O,O for –CO₂H. The first difference in the ordered lists gives –CO₂H priority.",
  },
  {
    id: "st-03",
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "A Fischer projection has CHO at the top, CH₂OH at the bottom, H on the left and OH on the right. Assign the central carbon.",
    choices: ["R", "S", "Achiral", "The depth of H is unknown"],
    answer: "A",
    hints: [
      "The carbonyl carbon outranks CH₂OH because its next list is O,O,H.",
      "A horizontal H points toward you.",
    ],
    solution:
      "The priorities are OH, CHO, CH₂OH, H. The trace right → top → bottom is counterclockwise. H points forward, so reverse this to obtain R.",
  },
  {
    id: "st-04",
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "In CHBr=C(Cl)CH₃ the Br and CH₃ groups appear on the same side of the C=C bond. Which assignment follows?",
    choices: [
      "Z, because Br and CH₃ match sides",
      "Z, because Br is the heaviest atom",
      "E, because Br and Cl are opposite",
      "No E/Z assignment is possible",
    ],
    answer: "C",
    hints: ["Compare two substituents at each end independently."],
    solution:
      "At the CHBr carbon, Br outranks H. At the other carbon, Cl outranks the carbon of CH₃. Since Br and CH₃ share a side, Br and Cl are opposite. The geometry is E.",
  },
  {
    id: "st-05",
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "Count the distinct configurational stereoisomers of HO₂C–CH(OH)–CH(OH)–CO₂H, including any achiral form.",
    answer: 3,
    tolerance: 0,
    hints: [
      "List the four formal R/S pairs.",
      "Try numbering the two identical ends in reverse order.",
    ],
    solution:
      "RR and SS form an enantiomeric pair. RS and SR describe one meso compound because the ends are identical and the chain can be renumbered from either end. The total is three.",
  },
];
