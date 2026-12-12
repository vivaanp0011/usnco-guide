import type { Problem } from "@/lib/types";

export const molecularOrbitalsProblems: Problem[] = [
  {
    id: "mo-01",
    topic: "bonding",
    topics: ["bonding", "molecular-orbitals"],
    difficulty: 1,
    examFocus: "both",
    type: "numeric",
    question:
      "A model diatomic has eight bonding and three antibonding electrons. Find its bond order.",
    answer: 2.5,
    tolerance: 0,
    hints: ["Each pair of bonding electrons contributes one bond order unit."],
    solution:
      "The excess bonding population is 8 − 3 = 5 electrons. Dividing by two gives 2.5. An odd net count gives a half-integer bond order.",
  },
  {
    id: "mo-02",
    topic: "bonding",
    topics: ["bonding", "molecular-orbitals"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "Which order goes from shortest to longest O–O distance in the simple molecular orbital model?",
    choices: ["O₂²⁻, O₂⁻, O₂", "O₂, O₂⁻, O₂²⁻", "O₂⁻, O₂, O₂²⁻", "O₂, O₂²⁻, O₂⁻"],
    answer: "B",
    hints: ["In which orbitals do the extra electrons go?"],
    solution:
      "Going from neutral oxygen to superoxide to peroxide adds electrons to π* orbitals. The bond orders fall from 2 to 1.5 to 1. A weaker net bond within this family corresponds to a longer distance.",
  },
  {
    id: "mo-03",
    topic: "bonding",
    topics: ["bonding", "molecular-orbitals"],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question:
      "For B₂ take the bonding π(2p) orbitals below σ(2p). Which pairing of bond order and unpaired electron count fits the ground state?",
    choices: [
      "One bond, zero unpaired",
      "Two bonds, two unpaired",
      "Half a bond, one unpaired",
      "One bond, two unpaired",
    ],
    answer: "D",
    hints: ["Two B atoms have six valence electrons. The first four fill the 2s combinations."],
    solution:
      "Two electrons remain in degenerate bonding π orbitals and occupy one each. These give bond order one and two unpaired electrons. The occupied σ(2s) and σ*(2s) cancel in bond order.",
  },
  {
    id: "mo-04",
    topic: "bonding",
    topics: ["bonding", "molecular-orbitals"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "N₂ has ten valence electrons. If its highest occupied orbital is bonding σ(2p), what bond order does N₂⁺ have?",
    answer: 2.5,
    tolerance: 0,
    hints: ["Neutral N₂ has a triple bond. Remove one electron from the specified orbital."],
    solution:
      "Neutral nitrogen has net six bonding electrons after cancellations. Removing one bonding electron leaves five net, which gives a bond order of 2.5.",
  },
  {
    id: "mo-05",
    topic: "bonding",
    topics: ["bonding", "molecular-orbitals"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Assume π(2p) is below σ(2p) for C₂ and the reverse ordering holds for O₂. Which pair has the same bond order but different numbers of unpaired electrons?",
    choices: ["C₂ and O₂", "N₂ and O₂⁺", "B₂ and O₂", "C₂ and O₂²⁻"],
    answer: "A",
    hints: [
      "Ignore the filled 2s pair of levels when counting net bonds.",
      "Put four 2p electrons into C₂, but eight into O₂.",
    ],
    solution:
      "C₂ fills both bonding π orbitals with four electrons. That gives bond order two and zero unpaired electrons. O₂ has six bonding 2p electrons and two separate antibonding electrons, also giving bond order two but with two unpaired. N₂, O₂⁺, B₂ and peroxide have bond orders 3, 2.5, 1 and 1 respectively.",
  },
];
