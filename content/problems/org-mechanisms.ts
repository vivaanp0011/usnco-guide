import type { Problem } from "@/lib/types";

/** Organic mechanism reasoning at National Exam depth — original items. */
export const orgMechanismsProblems: Problem[] = [
  {
    id: "orgm-01",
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
    topic: "organic",
    topics: ["organic", "stereochemistry"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "An optically active $(R)$-2-bromobutane undergoes $\\mathrm{S_N}2$ substitution with azide. What is the stereochemistry of the product 2-azidobutane?",
    choices: [
      "$(R)$ configuration retained",
      "No stereogenic center remains",
      "Racemic mixture",
      "$(S)$ configuration (inversion)",
    ],
    answer: "D",
    hints: ["$\\mathrm{S_N}2$ proceeds with backside attack and inversion of configuration."],
    solution:
      "Backside attack inverts the arrangement at C2. The incoming N is still higher in priority than either carbon substituent, so the priority order is preserved and the label changes from R to S. Check priorities before applying this shortcut elsewhere.",
    tags: ["SN2", "stereochemistry"],
  },
  {
    id: "orgm-03",
    topic: "organic",
    topics: ["organic", "elimination"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "When 2-bromo-2-methylpropane is heated with ethoxide in ethanol, the **major** organic outcome is best described as:",
    choices: [
      "$\\mathrm{E}2$ elimination to 2-methylpropene",
      "$\\mathrm{S_N}1$ substitution only",
      "$\\mathrm{S_N}2$ substitution to ethyl ether",
      "Aromatic substitution",
    ],
    answer: "A",
    hints: ["Tertiary substrate + strong, bulky base at elevated temperature favors elimination."],
    solution:
      "The tertiary halide forms an alkene via $\\mathrm{E}2$ with ethoxide; substitution is minor compared with dehydrohalogenation under these conditions.",
    tags: ["E2"],
  },
  {
    id: "orgm-04",
    topic: "organic",
    topics: ["organic", "curved arrows"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "In the addition of $\\mathrm{HBr}$ to 2-methylpropene, the first curved-arrow step (Markovnikov pathway) moves electrons from:",
    choices: [
      "A lone pair on $\\mathrm{Br^-}$ into the $\\pi$ bond without protonation",
      "$\\mathrm{C{-}H}$ $\\sigma$ bond into $\\mathrm{HBr}$",
      "$\\mathrm{H{-}Br}$ bond into $\\mathrm{Br}$ and from the $\\pi$ bond into the new $\\mathrm{C{-}H}$ bond",
      "The $\\pi$ bond into $\\mathrm{Br}$ while $\\mathrm{H}$ leaves as $\\mathrm{H^-}$",
    ],
    answer: "C",
    hints: [
      "Acidic addition begins with protonation of the alkene to the more substituted carbocation.",
    ],
    solution:
      "The alkene π electrons form a C–H bond as the H–Br electrons go to bromine. Putting hydrogen on the less substituted carbon leaves the more stable tertiary carbocation. Bromide can then attack it.",
    tags: ["addition"],
  },
  {
    id: "orgm-05",
    topic: "organic",
    topics: ["organic", "elimination"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Which factor most directly explains why $\\mathrm{E}2$ eliminations often require an **anti-periplanar** arrangement of $\\mathrm{C{-}H}$ and $\\mathrm{C{-}X}$ bonds?",
    choices: [
      "It minimizes steric hindrance only; orbitals are irrelevant",
      "Anti-periplanar geometry raises the activation energy",
      "It guarantees $\\mathrm{S_N}1$ products",
      "Overlap of the $\\mathrm{C{-}H}$ $\\sigma$ bond with the $\\mathrm{C{-}X}$ $\\sigma^*$ orbital in the transition state",
    ],
    answer: "D",
    hints: ["$\\mathrm{E}2$ is a concerted proton abstraction and leaving-group departure."],
    solution:
      "The $\\mathrm{E}2$ transition state needs aligned orbitals so the breaking $\\mathrm{C{-}H}$ bond can donate electron density into the antibonding $\\mathrm{C{-}X}$ orbital as the leaving group leaves.",
    tags: ["E2"],
  },
  {
    id: "orgm-06",
    topic: "organic",
    topics: ["organic", "substitution"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Order the nucleophilicity in **polar protic** solvent (weakest to strongest): $\\mathrm{F^-}$, $\\mathrm{Cl^-}$, $\\mathrm{Br^-}$, $\\mathrm{I^-}$.",
    choices: [
      "$\\mathrm{F^- < Cl^- < Br^- < I^-}$",
      "$\\mathrm{I^- < Br^- < Cl^- < F^-}$",
      "$\\mathrm{Br^- < I^- < Cl^- < F^-}$",
      "All are equal in protic solvent",
    ],
    answer: "A",
    hints: [
      "Smaller, harder anions are more strongly solvated in protic solvents, reducing effective nucleophilicity.",
    ],
    solution:
      "In polar protic media, larger, more polarizable halides are less tightly solvated and are stronger nucleophiles: $\\mathrm{F^- < Cl^- < Br^- < I^-}$.",
    tags: ["nucleophilicity"],
  },
  {
    id: "orgm-07",
    topic: "organic",
    topics: ["organic", "carbocations"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Among these simple alkyl carbocations, which has the greatest stabilization by adjacent alkyl groups?",
    choices: [
      "$\\mathrm{CH_3CH_2^+}$",
      "$(\\mathrm{CH_3})_2\\mathrm{CH^+}$",
      "$(\\mathrm{CH_3})_3\\mathrm{C^+}$",
      "$\\mathrm{CH_3^+}$",
    ],
    answer: "C",
    hints: ["Stability increases with substitution (hyperconjugation and inductive effects)."],
    solution:
      "The tertiary tert-butyl cation is most stabilized among these choices, which is why tertiary halides can undergo $\\mathrm{S_N}1$ under milder conditions.",
    tags: ["SN1"],
  },
  {
    id: "orgm-08",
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
