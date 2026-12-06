import type { Problem } from "@/lib/types";

export const enthalpyHessProblems: Problem[] = [
  {
    id: "eh-01",
    topic: "thermo",
    topics: ["thermo", "enthalpy"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A reaction releases heat to the surroundings at constant pressure. What is the sign of $\\Delta H$ for the **system**?",
    choices: ["Positive", "Negative", "Zero", "Cannot be determined"],
    answer: "B",
    hints: ["Exothermic: heat leaves the system."],
    solution:
      "Heat released means $q_{\\mathrm{system}} < 0$; at constant pressure $\\Delta H = q_p < 0$.",
    tags: ["calorimetry"],
  },
  {
    id: "eh-02",
    topic: "thermo",
    topics: ["thermo", "enthalpy"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "Combusting $1.00\\,\\mathrm{g}$ of ethanol releases $29.7\\,\\mathrm{kJ}$ at constant pressure. What is $\\Delta H$ in **kJ per mole** of $\\mathrm{C_2H_5OH}$ ($M = 46.0\\,\\mathrm{g\\,mol^{-1}}$)? Report the magnitude of the heat **released** as a positive number.",
    answer: 1370,
    tolerance: 20,
    hints: ["$n = 1.00/46.0\\,\\mathrm{mol}$; scale the observed heat."],
    solution:
      "$n \\approx 0.0217\\,\\mathrm{mol}$; $29.7/0.0217 \\approx 1.37 \\times 10^3\\,\\mathrm{kJ\\,mol^{-1}}$.",
    tags: ["combustion"],
  },
  {
    id: "eh-03",
    topic: "thermo",
    topics: ["thermo", "hess"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "Given $\\mathrm{C_{graphite} + O_2(g) \\rightarrow CO_2(g)}$, $\\Delta H = -393.5\\,\\mathrm{kJ\\,mol^{-1}}$ and $\\mathrm{CO(g) + \\tfrac{1}{2}O_2(g) \\rightarrow CO_2(g)}$, $\\Delta H = -283.0\\,\\mathrm{kJ\\,mol^{-1}}$. Find $\\Delta H$ in **kJ** for $\\mathrm{C_{graphite} + \\tfrac{1}{2}O_2(g) \\rightarrow CO(g)}$ (per mole CO formed). Report signed value.",
    answer: -110.5,
    tolerance: 1,
    hints: ["Reverse the CO oxidation and add to the graphite combustion."],
    solution:
      "Target = (1) − (2): $-393.5 - (-283.0) = -110.5\\,\\mathrm{kJ\\,mol^{-1}}$.",
    tags: ["hess"],
  },
  {
    id: "eh-04",
    topic: "thermo",
    topics: ["thermo", "enthalpy"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which process has $\\Delta H > 0$ under standard conditions?",
    choices: [
      "Condensing steam to liquid water",
      "Dissolving solid $\\mathrm{NaOH}$ in water (exothermic dissolution)",
      "Melting ice at $0\\,\\mathrm{°C}$",
      "Combusting methane",
    ],
    answer: "C",
    hints: ["Endothermic processes absorb heat from surroundings."],
    solution:
      "Melting requires energy input. Condensation, NaOH dissolution (net exothermic), and combustion release heat.",
    tags: ["sign"],
  },
  {
    id: "eh-05",
    topic: "thermo",
    topics: ["thermo", "calorimetry"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "Adding a metal sample at $80\\,\\mathrm{°C}$ to $100.\\,\\mathrm{g}$ water at $20\\,\\mathrm{°C}$ gives final $T = 22.0\\,\\mathrm{°C}$. Heat capacity of water is $4.18\\,\\mathrm{J\\,g^{-1}\\,K^{-1}}$; metal heat capacity is negligible compared with water. Heat gained by water in **J** (magnitude)?",
    answer: 840,
    tolerance: 30,
    hints: ["$q = m c \\Delta T$ for water with $\\Delta T = 2.0\\,\\mathrm{K}$."],
    solution: "$q = (100)(4.18)(2.0) \\approx 8.4 \\times 10^2\\,\\mathrm{J}$.",
    tags: ["calorimetry"],
  },
  {
    id: "eh-06",
    topic: "thermo",
    topics: ["thermo", "bond-enthalpy"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "Using average bond enthalpies, which estimate for $\\mathrm{H_2(g) + F_2(g) \\rightarrow 2\\,HF(g)}$ is **most reliable**?",
    choices: [
      "Bond enthalpies give exact $\\Delta H^\\circ$",
      "Bond enthalpies ignore changes in electron correlation and are approximate",
      "Bond enthalpies cannot be used for diatomic products",
      "Bond enthalpies apply only to ionic reactions",
    ],
    answer: "B",
    hints: ["Average bond energies are tabulated means, not state-function exact values."],
    solution:
      "Bond enthalpy estimates neglect resonance, differential states, and nonbonded interactions; they are useful but approximate.",
    tags: ["bond-enthalpy"],
  },
  {
    id: "eh-07",
    topic: "thermo",
    topics: ["thermo", "enthalpy"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "For $\\mathrm{N_2(g) + 3H_2(g) \\rightarrow 2NH_3(g)}$, $\\Delta H = -92\\,\\mathrm{kJ}$ per reaction as written. How much heat in **kJ** is released when $3.0\\,\\mathrm{mol}$ $\\mathrm{H_2}$ reacts completely (exothermic magnitude)?",
    answer: 92,
    tolerance: 2,
    hints: ["3 mol $\\mathrm{H_2}$ is exactly one reaction as written."],
    solution:
      "Stoichiometry gives one mole reaction → $92\\,\\mathrm{kJ}$ released.",
    tags: ["stoichiometry"],
  },
  {
    id: "eh-08",
    topic: "thermo",
    topics: ["thermo", "hess"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "If you reverse a chemical reaction, what happens to $\\Delta H$?",
    choices: [
      "Sign unchanged, magnitude halved",
      "Sign flips, magnitude unchanged",
      "Becomes zero",
      "Doubles in magnitude",
    ],
    answer: "B",
    hints: ["Enthalpy is a state function extensive in the reaction extent."],
    solution:
      "Reversing the reaction reverses the heat effect: $\\Delta H_{\\mathrm{rev}} = -\\Delta H_{\\mathrm{fwd}}$.",
    tags: ["hess"],
  },
];