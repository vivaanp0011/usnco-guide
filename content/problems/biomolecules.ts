import type { Problem } from "@/lib/types";

export const biomoleculesProblems: Problem[] = [
  {
    id: "bio-01",
    topic: "organic",
    topics: ["organic", "biomolecules"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "Which change converts the nucleoside adenosine into a nucleotide?",
    choices: [
      "Adding a second nitrogenous base",
      "Removing the 2′ hydroxyl group alone",
      "Replacing adenine with guanine",
      "Attaching a phosphate to the sugar",
    ],
    answer: "D",
    hints: ["List the three components of a nucleotide."],
    solution:
      "Adenosine contains adenine and ribose. A phosphate attached to ribose gives a nucleotide such as adenosine monophosphate. Changing only the base or sugar leaves the phosphate missing.",
  },
  {
    id: "bio-02",
    topic: "organic",
    topics: ["organic", "biomolecules"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "Which side chain is most likely to be buried away from water in a soluble globular protein at pH 7?",
    choices: ["–CH₂CH(CH₃)₂", "–CH₂COO⁻", "–CH₂OH", "–(CH₂)₄NH₃⁺"],
    answer: "A",
    hints: ["Look for charge or an opportunity to hydrogen-bond with water."],
    solution:
      "The branched hydrocarbon is nonpolar. The other groups have a charge or an OH that can interact favorably with water. This is a tendency, not a rule for every residue.",
  },
  {
    id: "bio-03",
    topic: "organic",
    topics: ["organic", "biomolecules"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "What is the molar mass in g/mol of an unmodified linear peptide of five glycine residues? Use 75.1 g/mol for glycine and 18.0 g/mol for water.",
    answer: 303.5,
    tolerance: 0.1,
    answerUnit: "g/mol",
    requireUnit: false,
    hints: ["Sketch five circles and count the connections along a line."],
    solution:
      "There are four peptide bonds. Subtract four water molecules in the net formula. The molar mass is 5 × 75.1 − 4 × 18.0 = 303.5 g/mol.",
  },
  {
    id: "bio-04",
    topic: "organic",
    topics: ["organic", "biomolecules"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A peptide has an N-terminus (pKa 9), C-terminus (pKa 2), two carboxyl side chains (each pKa 4) and one basic side chain (pKa 10 for its conjugate acid). No other groups ionize. What is its predominant net charge at pH 7?",
    answer: -1,
    tolerance: 0,
    hints: [
      "Which groups are protonated at pH 7?",
      "Count only the stated termini and side chains.",
    ],
    solution:
      "The N-terminus and basic side chain each contribute +1. The C-terminus and both carboxyl side chains each contribute −1. The predominant charge is +2 − 3 = −1.",
  },
  {
    id: "bio-05",
    topic: "organic",
    topics: ["organic", "biomolecules"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A free amino acid has a carboxyl group with pKa 2.1 and two ammonium groups with pKa values 8.9 and 10.7. Estimate its isoelectric point.",
    answer: 9.8,
    tolerance: 0.02,
    hints: [
      "Start with the net charge in very acidic solution.",
      "Identify the two deprotonations on either side of the neutral species.",
    ],
    solution:
      "The net charge runs +2, +1, 0, −1 as pH increases. The zero-charge form lies between pKa 8.9 and 10.7. Their midpoint, 9.8, estimates the isoelectric point.",
  },
];
