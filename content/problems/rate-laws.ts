import type { Problem } from "@/lib/types";

export const rateLawsProblems: Problem[] = [
  {
    id: "kin-01",
    topic: "kinetics",
    topics: ["kinetics", "rate-laws"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "At fixed temperature, doubling [NO₂] quadruples the initial rate of its decomposition. Varying the initial amounts of NO and O₂ has no effect on the measured rate. Which rate law fits these observations?",
    choices: [
      "$\\mathrm{rate} = k[\\mathrm{NO_2}]^2$",
      "$\\mathrm{rate} = k[\\mathrm{NO_2}]$",
      "$\\mathrm{rate} = k[\\mathrm{NO}]^2[\\mathrm{O_2}]$",
      "$\\mathrm{rate} = k[\\mathrm{NO_2}]^2[\\mathrm{O_2}]^{1/2}$",
    ],
    answer: "A",
    hints: [
      "Write the rate ratio in terms of the unknown order in NO₂.",
      "Which power of 2 equals the change in rate?",
    ],
    solution:
      "For an order n in NO₂, doubling concentration multiplies the rate by 2ⁿ. The measured factor of 4 gives n = 2. The products have no measured effect, so **rate = k[NO₂]²**.",
    tags: ["rate law"],
  },
  {
    id: "kin-02",
    topic: "kinetics",
    topics: ["kinetics", "units"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "If $\\mathrm{rate} = k[\\mathrm{A}]^2[\\mathrm{B}]$ with concentrations in $\\mathrm{mol\\,L^{-1}}$ and rate in $\\mathrm{M\\,s^{-1}}$, what are the units of $k$?",
    choices: [
      "$\\mathrm{M^{-1}\\,s^{-1}}$",
      "$\\mathrm{s^{-1}}$",
      "$\\mathrm{M^{-2}\\,s^{-1}}$",
      "$\\mathrm{M\\,s^{-1}}$",
    ],
    answer: "C",
    hints: ["Overall order is $2+1=3$. Units of $k$ must cancel two concentration factors."],
    solution:
      "Overall third order: $k$ has units $\\mathrm{M^{-2}\\,s^{-1}}$ so that $\\mathrm{M\\,s^{-1}} = k\\,\\mathrm{M^3}$.",
    tags: ["units"],
  },
  {
    id: "kin-03",
    topic: "kinetics",
    topics: ["kinetics", "half-life"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "A first-order decay has $k = 0.0693\\,\\mathrm{s^{-1}}$. What is the half-life in seconds?",
    answer: 10,
    tolerance: 0.08,
    hints: ["$t_{1/2} = 0.693/k$ for first order."],
    solution:
      "The first-order relation is ln([A]₀/[A]) = kt. When half remains, the concentration ratio is 2. It takes ln(2)/0.0693 = **10.0 s**. The initial concentration cancels.",
    tags: ["first order"],
    answerUnit: "s",
    requireUnit: false,
  },
  {
    id: "kin-04",
    topic: "kinetics",
    topics: ["kinetics", "integrated"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For a first-order reaction with $k = 0.230\\,\\mathrm{min^{-1}}$, how many minutes until $25\\%$ of reactant remains?",
    answer: 6.02737,
    tolerance: 0.012,
    hints: [
      "Use $\\ln([\\mathrm{A}]/[\\mathrm{A}]_0) = -kt$ with $[\\mathrm{A}]/[\\mathrm{A}]_0 = 0.25$.",
    ],
    solution:
      "The amount goes from 100% to 50% to 25%. These two halvings take the same time because the reaction is first order. One half-life is ln(2)/0.230 = 3.014 min. Twice that gives **6.03 min**.",
    tags: ["integrated rate law"],
    answerUnit: "min",
    requireUnit: false,
    commonWrongApproaches:
      "If the prompt had said 25% reacted, the remaining fraction would be 0.75 instead.",
  },
  {
    id: "kin-05",
    topic: "kinetics",
    topics: ["kinetics", "mechanisms"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A mechanism has a fast pre-equilibrium A + B ⇌ C, then a slow elementary step C → D. Which species is consumed in the rate-determining step?",
    choices: ["A only", "B only", "D", "C"],
    answer: "D",
    hints: [
      "The slow step sets the rate law; intermediates often appear when pre-equilibrium is assumed.",
    ],
    solution:
      "The slow step consumes C at rate k₂[C]. Substitution of the pre-equilibrium relation [C] = K₁[A][B] gives the observable rate k₂K₁[A][B].",
    tags: ["mechanism"],
  },
  {
    id: "kin-06",
    topic: "kinetics",
    topics: ["kinetics", "activation"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question: "Compared with the uncatalyzed path, a catalyst typically:",
    choices: [
      "Lowers $E_a$ and does not change $K$ at fixed $T$",
      "Lowers $\\Delta H^\\circ$ and increases $K$",
      "Raises $E_a$ and speeds the reverse reaction only",
      "Changes $K$ but not the rate",
    ],
    answer: "A",
    hints: ["Catalysts provide an alternative pathway with lower activation energy."],
    solution:
      "Catalysts lower $E_a$ for both directions; equilibrium constant $K$ depends on thermodynamics, not catalyst presence.",
    tags: ["catalysis"],
  },
  {
    id: "kin-07",
    topic: "kinetics",
    topics: ["kinetics", "zero-order"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "Zero-order consumption: $[\\mathrm{A}]$ drops from $0.80\\,\\mathrm{M}$ to $0.20\\,\\mathrm{M}$ in $300\\,\\mathrm{s}$ at constant rate. What is $k$ in $\\mathrm{M\\,s^{-1}}$?",
    answer: 0.002,
    tolerance: 0.00002,
    hints: ["Zero order: $[\\mathrm{A}] = [\\mathrm{A}]_0 - kt$."],
    solution:
      "The reactant falls at a fixed rate. Its concentration change over 300 s is 0.20 − 0.80 = −0.60 M. In [A] = [A]₀ − kt the slope is −k, so k = 0.60/300 = **0.0020 M/s**. A first-order constant would have different units.",
    tags: ["zero order"],
    answerUnit: "M/s",
    requireUnit: false,
  },
  {
    id: "kin-08",
    topic: "kinetics",
    topics: ["kinetics", "initial rates"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Initial rates for $\\mathrm{A + B \\rightarrow products}$: Run 1 $[\\mathrm{A}]=0.10$, $[\\mathrm{B}]=0.10$, rate $= 2.0\\times10^{-3}\\,\\mathrm{M\\,s^{-1}}$; Run 2 $[\\mathrm{A}]=0.20$, $[\\mathrm{B}]=0.10$, rate $= 4.0\\times10^{-3}$; Run 3 $[\\mathrm{A}]=0.20$, $[\\mathrm{B}]=0.20$, rate $= 1.6\\times10^{-2}$. What is the order in B?",
    choices: ["0", "2", "1", "3"],
    answer: "B",
    hints: [
      "Compare runs 2 and 3 where $[\\mathrm{A}]$ is fixed; rate quadruples when $[\\mathrm{B}]$ doubles.",
    ],
    solution:
      "From runs 2→3, doubling $[\\mathrm{B}]$ multiplies rate by 4 ($1.6\\times10^{-2}/4.0\\times10^{-3}$), so order in B is 2.",
    tags: ["initial rates"],
  },
];
