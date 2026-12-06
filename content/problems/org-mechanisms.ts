import type { Problem } from "@/lib/types";

/** Organic mechanism reasoning at National Exam depth — original items. */
export const orgMechanismsProblems: Problem[] = [
  {
    id: "orgm-01",
    title: "Which substrate and reagent combination is most likely to proceed by …",
    topic: "organic",
    topics: ["organic", "substitution"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Which substrate and reagent combination is **most likely** to proceed by an $\\mathrm{S_N}2$ mechanism at room temperature?",
    choices: [
      "$\\mathrm{(CH_3)_3CBr}$ with $\\mathrm{CH_3OH}$",
      "$\\mathrm{CH_3CH_2Br}$ with $\\mathrm{Na^+\\,N_3^-}$ in acetone",
      "$\\mathrm{CH_3CH_2Br}$ with $\\mathrm{H_2O}$ alone",
      "$\\mathrm{C_6H_5Br}$ with $\\mathrm{NaOH}$ in ethanol",
    ],
    answer: "B",
    hints: [
      "$\\mathrm{S_N}2$ favors primary (or methyl) substrates and strong nucleophiles in polar aprotic solvents.",
      "Steric crowding at the electrophilic carbon disfavors backside attack.",
    ],
    solution:
      "Primary $\\mathrm{CH_3CH_2Br}$ with the strong nucleophile $\\mathrm{N_3^-}$ in acetone (polar aprotic) is the classic $\\mathrm{S_N}2$ setup. Tertiary halides and weak nucleophiles favor $\\mathrm{S_N}1$/elimination; aryl halides are generally unreactive to substitution under these conditions.",
    tags: ["SN2"],
  },
  {
    id: "orgm-02",
    title: "An optically active (R)-2-bromobutane undergoes S N2 substitution wit…",
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "An optically active $(R)$-2-bromobutane undergoes $\\mathrm{S_N}2$ substitution with azide. What is the stereochemistry of the product 2-azidobutane?",
    choices: [
      "$(R)$ configuration retained",
      "$(S)$ configuration (inversion)",
      "Racemic mixture",
      "No stereogenic center remains",
    ],
    answer: "B",
    hints: [
      "$\\mathrm{S_N}2$ proceeds with backside attack and inversion of configuration.",
    ],
    solution:
      "Backside displacement inverts the stereochemical label: $(R)$-2-bromobutane gives $(S)$-2-azidobutane.",
    tags: ["SN2", "stereochemistry"],
  },
  {
    id: "orgm-03",
    title: "When 2-bromo-2-methylpropane is heated with ethoxide in ethanol, the …",
    topic: "organic",
    topics: ["organic", "elimination"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "When 2-bromo-2-methylpropane is heated with ethoxide in ethanol, the **major** organic outcome is best described as:",
    choices: [
      "$\\mathrm{S_N}2$ substitution to ethyl ether",
      "$\\mathrm{S_N}1$ substitution only",
      "$\\mathrm{E}2$ elimination to 2-methylpropene",
      "Aromatic substitution",
    ],
    answer: "C",
    hints: [
      "Tertiary substrate + strong, bulky base at elevated temperature favors elimination.",
    ],
    solution:
      "The tertiary halide forms an alkene via $\\mathrm{E}2$ with ethoxide; substitution is minor compared with dehydrohalogenation under these conditions.",
    tags: ["E2"],
  },
  {
    id: "orgm-04",
    title: "In the addition of HBr to 2-methylpropene, the first curved-arrow ste…",
    topic: "organic",
    topics: ["organic", "curved arrows"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "In the addition of $\\mathrm{HBr}$ to 2-methylpropene, the first curved-arrow step (Markovnikov pathway) moves electrons from:",
    choices: [
      "$\\mathrm{H{-}Br}$ bond into $\\mathrm{Br}$ and from the $\\pi$ bond into the new $\\mathrm{C{-}H}$ bond",
      "$\\mathrm{C{-}H}$ $\\sigma$ bond into $\\mathrm{HBr}$",
      "A lone pair on $\\mathrm{Br^-}$ into the $\\pi$ bond without protonation",
      "The $\\pi$ bond into $\\mathrm{Br}$ while $\\mathrm{H}$ leaves as $\\mathrm{H^-}$",
    ],
    answer: "A",
    hints: [
      "Acidic addition begins with protonation of the alkene to the more substituted carbocation.",
    ],
    solution:
      "The electrophilic proton adds to the alkene (electrons from $\\pi$ to $\\mathrm{H}$) while $\\mathrm{H{-}Br}$ heterolysis supplies $\\mathrm{Br^-}$, which then attacks the carbocation. The description in (A) captures the initiating bond polarization pattern taught for electrophilic addition.",
    tags: ["addition"],
  },
  {
    id: "orgm-05",
    title: "Which factor most directly explains why E2 eliminations often require…",
    topic: "organic",
    topics: ["organic", "elimination"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Which factor most directly explains why $\\mathrm{E}2$ eliminations often require an **anti-periplanar** arrangement of $\\mathrm{C{-}H}$ and $\\mathrm{C{-}X}$ bonds?",
    choices: [
      "It minimizes steric hindrance only; orbitals are irrelevant",
      "Overlap of the $\\mathrm{C{-}H}$ $\\sigma$ bond with the $\\mathrm{C{-}X}$ $\\sigma^*$ orbital in the transition state",
      "It guarantees $\\mathrm{S_N}1$ products",
      "Anti-periplanar geometry raises the activation energy",
    ],
    answer: "B",
    hints: [
      "$\\mathrm{E}2$ is a concerted proton abstraction and leaving-group departure.",
    ],
    solution:
      "The $\\mathrm{E}2$ transition state needs aligned orbitals so the breaking $\\mathrm{C{-}H}$ bond can donate electron density into the antibonding $\\mathrm{C{-}X}$ orbital as the leaving group leaves.",
    tags: ["E2"],
  },
  {
    id: "orgm-06",
    title: "Order the nucleophilicity in polar protic solvent (weakest to stronge…",
    topic: "organic",
    topics: ["organic", "substitution"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Order the nucleophilicity in **polar protic** solvent (weakest to strongest): $\\mathrm{F^-}$, $\\mathrm{Cl^-}$, $\\mathrm{Br^-}$, $\\mathrm{I^-}$.",
    choices: [
      "$\\mathrm{I^- < Br^- < Cl^- < F^-}$",
      "$\\mathrm{F^- < Cl^- < Br^- < I^-}$",
      "$\\mathrm{Br^- < I^- < Cl^- < F^-}$",
      "All are equal in protic solvent",
    ],
    answer: "B",
    hints: [
      "Smaller, harder anions are more strongly solvated in protic solvents, reducing effective nucleophilicity.",
    ],
    solution:
      "In polar protic media, larger, more polarizable halides are less tightly solvated and are stronger nucleophiles: $\\mathrm{F^- < Cl^- < Br^- < I^-}$.",
    tags: ["nucleophilicity"],
  },
  {
    id: "orgm-07",
    title: "Which carbocation is most stable at room temperature?",
    topic: "organic",
    topics: ["organic", "carbocations"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Which carbocation is **most stable** at room temperature?",
    choices: [
      "$\\mathrm{CH_3CH_2^+}$",
      "$(\\mathrm{CH_3})_2\\mathrm{CH^+}$",
      "$(\\mathrm{CH_3})_3\\mathrm{C^+}$",
      "$\\mathrm{CH_3^+}$",
    ],
    answer: "C",
    hints: [
      "Stability increases with substitution (hyperconjugation and inductive effects).",
    ],
    solution:
      "The tertiary tert-butyl cation is most stabilized among these choices, which is why tertiary halides can undergo $\\mathrm{S_N}1$ under milder conditions.",
    tags: ["SN1"],
  },
  {
    id: "orgm-08",
    title: "In the acid-catalyzed hydrolysis of an ester to a carboxylic acid and…",
    topic: "organic",
    topics: ["organic", "mechanisms"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "In the acid-catalyzed hydrolysis of an ester to a carboxylic acid and alcohol, which species is the **electrophile** in the key carbonyl addition step?",
    choices: [
      "Neutral ester carbonyl carbon",
      "Protonated ester (oxonium at carbonyl oxygen)",
      "Water only",
      "The alkoxide leaving group before protonation",
    ],
    answer: "B",
    hints: [
      "Protonation of the carbonyl oxygen activates the carbonyl toward nucleophilic attack.",
    ],
    solution:
      "Protonation at the carbonyl oxygen draws electron density away from the carbonyl carbon, making the protonated ester the electrophile attacked by water (or alcohol) in the tetrahedral intermediate pathway.",
    tags: ["addition-elimination"],
  },
];