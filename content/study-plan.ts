/** A suggested 8-week order for the Local Exam. Week 1 starts eight weeks before the window. */
export const studyPlanPath = "/how-to-study-for-usnco";
export const studyPlanTitle = "How to study for the USNCO Local Exam";
export const studyPlanDescription =
  "An 8-week USNCO Local Exam plan: take a released ACS paper, find your weak topics, then work through matched lessons and practice problems.";

export type PlanWeek = {
  focus: string;
  lessons: string[];
  /** Practice bank subject ids. */
  practice: string[];
  /** A released paper to take under time this week. */
  paper?: "previous" | "local";
};

export const studyPlanWeeks: PlanWeek[] = [
  {
    focus: "Find your starting point",
    lessons: ["mole-map", "quantum-numbers", "lab-safety-error"],
    practice: [],
    paper: "previous",
  },
  {
    focus: "Stoichiometry and solutions",
    lessons: ["solutions-conc", "raoults-law", "colligative-properties"],
    practice: ["stoichiometry"],
  },
  {
    focus: "Atoms and bonding",
    lessons: ["periodic-trends", "light-and-spectra", "nuclear-decay", "lewis-vsepr", "molecular-orbitals"],
    practice: ["atomic", "bonding"],
  },
  {
    focus: "States of matter and thermodynamics",
    lessons: ["ideal-gas", "effusion", "phase-diagrams", "vapor-pressure", "unit-cells", "enthalpy-hess", "gibbs-spontaneity"],
    practice: ["states", "thermo"],
  },
  {
    focus: "Kinetics and equilibrium",
    lessons: [
      "rates-and-energy",
      "rate-laws",
      "dynamic-equilibrium",
      "reaction-quotient",
      "ice-tables",
      "le-chatelier",
    ],
    practice: ["kinetics", "equilibrium"],
  },
  {
    focus: "Acids, solubility and redox",
    lessons: [
      "ph-neutralization",
      "weak-acids",
      "buffers",
      "solubility-ksp",
      "redox-balancing",
      "electrolysis",
    ],
    practice: ["acids", "redox"],
  },
  {
    focus: "Descriptive, lab and organic chemistry",
    lessons: ["qualitative-cations", "functional-groups", "stereochemistry", "conformations", "biomolecules"],
    practice: ["descriptive", "organic"],
  },
  {
    focus: "Full paper and review",
    lessons: [],
    practice: [],
    paper: "local",
  },
];
