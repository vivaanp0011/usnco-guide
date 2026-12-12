import type { Problem } from "@/lib/types";

export const organicReactionProblems: Problem[] = [
  {
    id: "carb-01",
    topic: "organic",
    topics: ["organic", "organic-reactions"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "An anionic nucleophile adds to the carbonyl carbon of an uncharged aldehyde. Before any proton transfer, what has happened to the carbonyl oxygen?",
    choices: [
      "It leaves as oxide.",
      "It forms a third bond and becomes positively charged.",
      "It has one bond to carbon and a formal charge of −1.",
      "It remains double bonded and neutral.",
    ],
    answer: "C",
    hints: [
      "Count how many bonds carbon would have if the C=O bond stayed intact.",
      "Move the π pair onto oxygen and count its lone pairs.",
    ],
    solution:
      "Oxygen keeps one σ bond and gains the π pair as a third lone pair. Its formal charge is 6 − (6 + 1) = −1. Carbon now has four single bonds.",
  },
  {
    id: "carb-02",
    topic: "organic",
    topics: ["organic", "organic-reactions"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "Which carbonyl compound gives a primary alcohol after addition of an ethyl group from a Grignard reagent and protonation?",
    choices: ["Methanal", "Ethanal", "Propanone", "Butanal"],
    answer: "A",
    hints: [
      "Count the carbon neighbors of the carbon bearing OH in a primary alcohol.",
      "The incoming ethyl group already supplies one carbon neighbor.",
    ],
    solution:
      "Methanal, H₂C=O, starts with zero carbon neighbors on the carbonyl carbon. After addition the structure is CH₃CH₂CH₂OH. Ethanal and butanal would each give a secondary alcohol, and propanone would give a tertiary alcohol.",
  },
  {
    id: "carb-03",
    topic: "organic",
    topics: ["organic", "organic-reactions"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "In CH₃C(=O)–¹⁸O–CH₃ the isotope labels the single-bonded oxygen. In ordinary base hydrolysis by acyl substitution, where does the label end up? Assume no subsequent isotope exchange.",
    choices: [
      "In both oxygens of each acetate ion",
      "Only in the acetate ion",
      "In a free oxide ion",
      "In the methanol",
    ],
    answer: "D",
    hints: [
      "Mark the bond between the acyl carbon and the labeled oxygen.",
      "A methoxide ion leaves with its O–CH₃ bond intact.",
    ],
    solution:
      "Collapse of the tetrahedral intermediate breaks the acyl carbon–¹⁸O bond. The labeled methoxide takes a proton to give CH₃¹⁸OH. The original carbonyl oxygen and the oxygen from hydroxide remain in acetate.",
  },
  {
    id: "carb-04",
    topic: "organic",
    topics: ["organic", "organic-reactions"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "A cyano group, –C≡N, withdraws by resonance. Which comparison is expected for 4-cyanophenol and 3-cyanophenol in water?",
    choices: [
      "The 3-isomer is more acidic because a phenoxide contributor puts negative charge at C3.",
      "The 4-isomer is more acidic because its conjugate base can spread negative charge onto nitrogen.",
      "The two acids must have equal pKa because their molecular formulas are identical.",
      "The 4-isomer is less acidic because conjugate-base stabilization raises pKa.",
    ],
    answer: "B",
    hints: [
      "Start at C1, the ring carbon bonded to phenoxide oxygen.",
      "Draw a contributor with a pair at C4. Can that pair form a bond to the cyano carbon?",
    ],
    solution:
      "In the 4-isomer a phenoxide contributor puts a pair on the ring carbon bearing –C≡N. Forming a π bond toward the cyano carbon and moving one C≡N pair to N extends delocalization. This path is missing at C3. Stabilizing the conjugate base lowers pKa.",
  },
  {
    id: "carb-05",
    topic: "organic",
    topics: ["organic", "organic-reactions"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Under comparable conditions for electrophilic aromatic substitution, which ring normally reacts more slowly than benzene yet favors ortho and para substitution?",
    choices: ["Methoxybenzene", "Methylbenzene", "Chlorobenzene", "Benzaldehyde"],
    answer: "C",
    hints: [
      "Separate the influence on the overall rate from the relative energies for attack at different positions.",
      "Look for withdrawal through σ bonds combined with lone-pair donation into the ring.",
    ],
    solution:
      "Chlorine strongly withdraws through the σ framework. Its lone pairs can still stabilize a positively charged contributor for ortho and para attack. Alkyl and methoxy groups generally activate the ring, while the formyl group in benzaldehyde directs mainly meta.",
  },
];
