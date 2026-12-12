import type { Problem } from "@/lib/types";

export const functionalGroupsProblems: Problem[] = [
  {
    id: "org-01",
    topic: "organic",
    topics: ["organic", "nomenclature"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "When naming a branched acyclic alkane, how do you decide the length of the parent chain?",
    choices: [
      "Count every carbon in the molecular formula.",
      "Follow the chain drawn horizontally.",
      "Trace the longest continuous path of carbon atoms.",
      "Choose the shortest path between branches.",
    ],
    answer: "C",
    hints: ["Imagine bending the drawing. The name should be unchanged."],
    solution:
      "Trace connected paths from one end carbon to another without revisiting a carbon. The longest path sets the parent chain length, even if it turns a corner on the page.",
    tags: ["IUPAC"],
  },
  {
    id: "org-02",
    topic: "organic",
    topics: ["organic", "functional"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "The oxygen in CH₃CH₂OH is bonded to hydrogen and to a saturated carbon. Which functional group is present?",
    choices: ["Alcohol (-OH)", "Ester", "Ketone", "Amine"],
    answer: "A",
    hints: ["$\\mathrm{CH_3CH_2OH}$ is a primary alcohol."],
    solution:
      "The O–H bond on a saturated carbon is an alcohol group. Compare CH₃OCH₃. Its oxygen also makes two single bonds but both go to carbon, making it an ether.",
    tags: ["alcohol"],
  },
  {
    id: "org-03",
    topic: "organic",
    topics: ["organic", "functional"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A parent chain has a C=C bond, a –COOH group and a chlorine substituent. Which listed feature determines the principal functional group suffix?",
    choices: [
      "The saturated C–C bonds",
      "The C=C bond",
      "The chlorine substituent",
      "The carboxylic acid",
    ],
    answer: "D",
    hints: [
      "Separate the principal characteristic group from substituent prefixes and unsaturation.",
    ],
    solution:
      "The carboxyl group supplies the acid suffix. The name can still include the double bond with an ‘en’ infix and chlorine as a ‘chloro’ prefix. All three get described, but the acid sets the suffix.",
    tags: ["priority"],
  },
  {
    id: "org-04",
    topic: "organic",
    topics: ["organic", "nomenclature"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "Which preferred systematic name unambiguously specifies the position of the hydroxyl in CH₃CH₂CH₂OH?",
    choices: ["Propane", "Propanol", "Propan-2-ol", "Propan-1-ol"],
    answer: "D",
    hints: ["Three-carbon chain; -OH at carbon 1."],
    solution:
      "The chain has three carbons. Number from the hydroxyl end to give the OH the lower locant, 1. The name is propan-1-ol.",
    tags: ["naming"],
  },
  {
    id: "org-05",
    topic: "organic",
    topics: ["organic", "functional"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question: "In a neutral organic molecule, which observation identifies an aldehyde group?",
    choices: [
      "A carbonyl carbon bonded to two carbon atoms",
      "A carbonyl carbon bonded to H and to another carbon or H",
      "A carbonyl carbon bonded to –OH",
      "A carbonyl carbon bonded to –OR, with R an alkyl group",
    ],
    answer: "B",
    hints: ["Aldehydes: -CHO; ketones: carbonyl between two carbons."],
    solution:
      "The aldehyde group is –CHO. The carbonyl carbon is attached to at least one hydrogen and its other single bond is to carbon or hydrogen. Compare a ketone, where both single bonds are to carbon.",
    tags: ["carbonyl"],
  },
  {
    id: "org-06",
    topic: "organic",
    topics: ["organic", "isomers"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question: "How are CH₃CH₂OCH₃ and CH₃CH₂CH₂OH related?",
    choices: [
      "Constitutional (functional group) isomers",
      "Identical",
      "Enantiomers only",
      "Resonance structures",
    ],
    answer: "A",
    hints: ["Count every atom, then list the atoms directly attached to oxygen in each structure."],
    solution:
      "Both formulas count out to C₃H₈O. In the first, oxygen connects two carbons. In the second, it connects a carbon and a hydrogen. Different connectivity with the same formula makes them **constitutional isomers**. Rotating single bonds cannot interchange them.",
    tags: ["isomers"],
  },
  {
    id: "org-07",
    topic: "organic",
    topics: ["organic", "spectroscopy-lite"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "An IR spectrum shows a strong, broad band from 3200 to 3600 cm⁻¹ and no carbonyl band near 1700 cm⁻¹. Which pure compound best fits?",
    choices: ["Propanone", "Propan-1-ol", "Propanoic acid", "Propene"],
    answer: "B",
    hints: [
      "Hydrogen bonding broadens an O–H stretching band.",
      "Use the missing carbonyl absorption to distinguish an alcohol from a carboxylic acid.",
    ],
    solution:
      "An alcohol has an O–H bond but no carbonyl. Propanoic acid has both features and should give a strong C=O band as well. Propanone lacks O–H, and propene has neither group.",
    tags: ["IR"],
  },
  {
    id: "org-08",
    topic: "organic",
    topics: ["organic", "nomenclature"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Two methyl groups occupy opposite carbon atoms on a benzene ring. Which term describes their relative positions?",
    choices: ["ortho (1,2)", "meta (1,3)", "para (1,4)", "allylic"],
    answer: "C",
    hints: ["Para = 1,4 relationship on a benzene ring."],
    solution:
      "Number one substituted ring carbon 1. Count around the six-membered ring and the opposite carbon is 4. The 1,2 arrangement is ortho, 1,3 is meta and **1,4 is para**.",
    tags: ["aromatic"],
  },
];
