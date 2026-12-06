import type { Problem } from "@/lib/types";

export const labSafetyErrorProblems: Problem[] = [
  {
    id: "lse-01",
    title: "Which lab action is least appropriate when diluting a concentrated acid?",
    topic: "descriptive",
    topics: ["descriptive", "lab", "safety"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question:
      "Which lab action is **least** appropriate when diluting a concentrated acid?",
    choices: [
      "Add acid slowly to water with stirring",
      "Use a face shield and splash goggles",
      "Add water to concentrated acid in the beaker",
      "Work in a fume hood if vapors are possible",
    ],
    answer: "C",
    hints: [
      "Recall the mnemonic: acid to water, never water to acid.",
      "The first drops of water into conc. acid can boil and spatter.",
    ],
    solution:
      "Never add water to concentrated acid; add acid to water slowly. (A), (B), and (D) are standard safe practices.",
    tags: ["safety"],
  },
  {
    id: "lse-02",
    title: "A balance reads 1.024 , g on a penny. How many significant figures ar…",
    topic: "descriptive",
    topics: ["descriptive", "lab", "measurement"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question:
      "A balance reads $1.024\\,\\mathrm{g}$ on a penny. How many **significant figures** are in this measurement?",
    choices: ["3", "4", "5", "6"],
    answer: "B",
    hints: [
      "All digits shown on a calibrated instrument are significant, including zeros between nonzero digits.",
    ],
    solution: "The reading $1.024$ has four significant figures: 1, 0, 2, and 4.",
    tags: ["sig figs"],
  },
  {
    id: "lse-03",
    title: "A true mass is 2.50 , g. A student measures 2.38 , g. What is the per…",
    topic: "descriptive",
    topics: ["descriptive", "lab", "error"],
    difficulty: 2,
    examFocus: "foundations",
    type: "numeric",
    question:
      "A true mass is $2.50\\,\\mathrm{g}$. A student measures $2.38\\,\\mathrm{g}$. What is the **percent error** (report one decimal place)?",
    answer: 4.8,
    tolerance: 0.2,
    hints: [
      "$\\%\\,\\mathrm{error} = |(\\mathrm{experimental} - \\mathrm{accepted}) / \\mathrm{accepted}| \\times 100\\%$.",
    ],
    solution:
      "$|2.38 - 2.50| / 2.50 \\times 100\\% = 0.12/2.50 \\times 100\\% = 4.8\\%$.",
    tags: ["percent error"],
  },
  {
    id: "lse-04",
    title: "Which volume is largest?",
    topic: "descriptive",
    topics: ["descriptive", "lab", "units"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question:
      "Which volume is **largest**?",
    choices: [
      "$25\\,\\mathrm{mL}$",
      "$0.030\\,\\mathrm{L}$",
      "$2.5 \\times 10^{-5}\\,\\mathrm{m^3}$",
      "$2.2 \\times 10^{4}\\,\\mu\\mathrm{L}$",
    ],
    answer: "C",
    hints: [
      "Convert everything to the same unit (e.g. mL): $1\\,\\mathrm{L}=1000\\,\\mathrm{mL}$, $1\\,\\mathrm{m^3}=10^6\\,\\mathrm{mL}$.",
    ],
    solution:
      "(A) $25\\,\\mathrm{mL}$; (B) $30\\,\\mathrm{mL}$; (C) $2.5\\times10^{-5}\\,\\mathrm{m^3}=25\\,\\mathrm{L}=2.5\\times10^4\\,\\mathrm{mL}$; (D) $22\\,\\mathrm{mL}$. (C) is largest.",
    tags: ["units"],
  },
  {
    id: "lse-05",
    title: "Which piece of glassware should you choose to deliver exactly 10.00 ,…",
    topic: "descriptive",
    topics: ["descriptive", "lab", "glassware"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Which piece of glassware should you choose to deliver **exactly** $10.00\\,\\mathrm{mL}$ of solution to a flask?",
    choices: [
      "Graduated cylinder",
      "Beaker",
      "Volumetric pipette",
      "Erlenmeyer flask",
    ],
    answer: "C",
    hints: [
      "Look for calibrated \"to deliver\" (TD) glassware with a single fill line.",
    ],
    solution:
      "A volumetric pipette is designed to deliver one fixed volume accurately. Graduated cylinders and beakers are less precise for exact transfers.",
    tags: ["technique"],
  },
  {
    id: "lse-06",
    title: "Masses (g) of a metal slug: 5.12, 5.18, 5.15, 5.11. What is the avera…",
    topic: "descriptive",
    topics: ["descriptive", "lab", "error"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "Masses (g) of a metal slug: $5.12$, $5.18$, $5.15$, $5.11$. What is the **average** mass to two decimal places?",
    answer: 5.14,
    tolerance: 0.01,
    hints: ["Sum the four values and divide by 4."],
    solution: "$(5.12+5.18+5.15+5.11)/4 = 20.56/4 = 5.14\\,\\mathrm{g}$.",
    tags: ["precision"],
  },
  {
    id: "lse-07",
    title: "An unknown bottle has a torn label but smells strongly of vinegar and…",
    topic: "descriptive",
    topics: ["descriptive", "lab", "safety"],
    difficulty: 1,
    examFocus: "foundations",
    type: "mc",
    question:
      "An unknown bottle has a torn label but smells strongly of vinegar and the word \"corrosive\" is visible. What is the best first step?",
    choices: [
      "Open and sniff directly to identify it",
      "Neutralize with base in an open beaker",
      "Treat as hazardous; do not use until identified; notify instructor",
      "Pour a small amount down the drain with water",
    ],
    answer: "C",
    hints: [
      "When identity is uncertain, assume the worst-case hazard class.",
    ],
    solution:
      "Unknown or mislabeled reagents must not be used until properly identified. Report to the instructor and follow institutional waste protocols.",
    tags: ["safety"],
  },
  {
    id: "lse-08",
    title: "Two students measure the same buret reading: 0.45 , mL and 0.51 , mL …",
    topic: "descriptive",
    topics: ["descriptive", "lab", "error"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Two students measure the same buret reading: $0.45\\,\\mathrm{mL}$ and $0.51\\,\\mathrm{mL}$ (same equipment, same technique). This spread mainly reflects:",
    choices: [
      "Systematic error only",
      "Random (precision) variation",
      "A calculation mistake in molarity",
      "A violation of significant-figure rules",
    ],
    answer: "B",
    hints: [
      "Systematic error would shift both readings the same direction consistently; small scatter points to random uncertainty.",
    ],
    solution:
      "Close but not identical replicate readings reflect **random** uncertainty (precision), not necessarily a built-in systematic bias.",
    tags: ["precision"],
  },
];