import type { Problem } from "@/lib/types";

export const rateLawsProblems: Problem[] = [
  {
    id: "kin-01",
    title: "For 2 ,NO 2(g) rightarrow 2 ,NO(g) + O 2(g), experimental data show r…",
    topic: "kinetics",
    topics: ["kinetics", "rate-laws"],
    difficulty: 2,
    examFocus: "national",
    type: "mc",
    question:
      "For $\\mathrm{2\\,NO_2(g) \\rightarrow 2\\,NO(g) + O_2(g)}$, experimental data show rate $\\propto [\\mathrm{NO_2}]^2$. What is the rate law?",
    choices: [
      "$\\mathrm{rate} = k[\\mathrm{NO_2}]$",
      "$\\mathrm{rate} = k[\\mathrm{NO_2}]^2$",
      "$\\mathrm{rate} = k[\\mathrm{NO}]^2[\\mathrm{O_2}]$",
      "$\\mathrm{rate} = k[\\mathrm{NO_2}]^2[\\mathrm{O_2}]^{1/2}$",
    ],
    answer: "B",
    hints: [
      "Rate law orders come from experiment, not from the balanced equation coefficients alone.",
    ],
    solution:
      "The data specify second order in $\\mathrm{NO_2}$: $\\mathrm{rate} = k[\\mathrm{NO_2}]^2$.",
    tags: ["rate law"],
  },
  {
    id: "kin-02",
    title: "If rate = k[ A] 2[ B] with concentrations in mol ,L -1 and rate in M …",
    topic: "kinetics",
    topics: ["kinetics", "units"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "If $\\mathrm{rate} = k[\\mathrm{A}]^2[\\mathrm{B}]$ with concentrations in $\\mathrm{mol\\,L^{-1}}$ and rate in $\\mathrm{M\\,s^{-1}}$, what are the units of $k$?",
    choices: [
      "$\\mathrm{M^{-1}\\,s^{-1}}$",
      "$\\mathrm{M^{-2}\\,s^{-1}}$",
      "$\\mathrm{s^{-1}}$",
      "$\\mathrm{M\\,s^{-1}}$",
    ],
    answer: "B",
    hints: ["Overall order is $2+1=3$. Units of $k$ must cancel two concentration factors."],
    solution:
      "Overall third order: $k$ has units $\\mathrm{M^{-2}\\,s^{-1}}$ so that $\\mathrm{M\\,s^{-1}} = k\\,\\mathrm{M^3}$.",
    tags: ["units"],
  },
  {
    id: "kin-03",
    title: "A first-order decay has k = 0.0693 , s -1. What is the half-life in s…",
    topic: "kinetics",
    topics: ["kinetics", "half-life"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "A first-order decay has $k = 0.0693\\,\\mathrm{s^{-1}}$. What is the half-life in seconds?",
    answer: 10,
    tolerance: 0.2,
    hints: ["$t_{1/2} = 0.693/k$ for first order."],
    solution: "$t_{1/2} = 0.693/0.0693 \\approx 10\\,\\mathrm{s}$.",
    tags: ["first order"],
  },
  {
    id: "kin-04",
    title: "For a first-order reaction with k = 0.230 , min -1, how many minutes …",
    topic: "kinetics",
    topics: ["kinetics", "integrated"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For a first-order reaction with $k = 0.230\\,\\mathrm{min^{-1}}$, how many minutes until $25\\%$ of reactant remains?",
    answer: 6.02,
    tolerance: 0.15,
    hints: [
      "Use $\\ln([\\mathrm{A}]/[\\mathrm{A}]_0) = -kt$ with $[\\mathrm{A}]/[\\mathrm{A}]_0 = 0.25$.",
    ],
    solution:
      "$t = -\\ln(0.25)/0.230 = \\ln(4)/0.230 \\approx 6.02\\,\\mathrm{min}$.",
    tags: ["integrated rate law"],
  },
  {
    id: "kin-05",
    title: "A proposed mechanism has a fast pre-equilibrium A + B ⇌ C followed by…",
    topic: "kinetics",
    topics: ["kinetics", "mechanisms"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "A proposed mechanism has a fast pre-equilibrium $\\mathrm{A + B \\rightleftharpoons C}$ followed by slow $\\mathrm{C \\rightarrow D}$. The rate law is $\\mathrm{rate} = k'[\\mathrm{A}][\\mathrm{B}]$. Which species appears in the rate-determining step?",
    choices: ["A only", "B only", "C", "D"],
    answer: "C",
    hints: [
      "The slow step sets the rate law; intermediates often appear when pre-equilibrium is assumed.",
    ],
    solution:
      "Rate is set by the slow step $\\mathrm{C \\rightarrow D}$, so the RDS involves C (formed from A and B).",
    tags: ["mechanism"],
  },
  {
    id: "kin-06",
    title: "Compared with the uncatalyzed path, a catalyst typically:",
    topic: "kinetics",
    topics: ["kinetics", "activation"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Compared with the uncatalyzed path, a catalyst typically:",
    choices: [
      "Lowers $\\Delta H^\\circ$ and increases $K$",
      "Lowers $E_a$ and does not change $K$ at fixed $T$",
      "Raises $E_a$ and speeds the reverse reaction only",
      "Changes $K$ but not the rate",
    ],
    answer: "B",
    hints: ["Catalysts provide an alternative pathway with lower activation energy."],
    solution:
      "Catalysts lower $E_a$ for both directions; equilibrium constant $K$ depends on thermodynamics, not catalyst presence.",
    tags: ["catalysis"],
  },
  {
    id: "kin-07",
    title: "Zero-order consumption: [ A] drops from 0.80 , M to 0.20 , M in 300 ,…",
    topic: "kinetics",
    topics: ["kinetics", "zero-order"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "Zero-order consumption: $[\\mathrm{A}]$ drops from $0.80\\,\\mathrm{M}$ to $0.20\\,\\mathrm{M}$ in $300\\,\\mathrm{s}$ at constant rate. What is $k$ in $\\mathrm{M\\,s^{-1}}$?",
    answer: 0.002,
    tolerance: 0.0001,
    hints: ["Zero order: $[\\mathrm{A}] = [\\mathrm{A}]_0 - kt$."],
    solution:
      "$\\Delta[\\mathrm{A}]=0.60\\,\\mathrm{M}$ over $300\\,\\mathrm{s}$, so $k = 0.60/300 = 0.002\\,\\mathrm{M\\,s^{-1}}$.",
    tags: ["zero order"],
  },
  {
    id: "kin-08",
    title: "Initial rates for A + B rightarrow products: Run 1 [ A]=0.10, [ B]=0.…",
    topic: "kinetics",
    topics: ["kinetics", "initial rates"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "Initial rates for $\\mathrm{A + B \\rightarrow products}$: Run 1 $[\\mathrm{A}]=0.10$, $[\\mathrm{B}]=0.10$, rate $= 2.0\\times10^{-3}\\,\\mathrm{M\\,s^{-1}}$; Run 2 $[\\mathrm{A}]=0.20$, $[\\mathrm{B}]=0.10$, rate $= 4.0\\times10^{-3}$; Run 3 $[\\mathrm{A}]=0.20$, $[\\mathrm{B}]=0.20$, rate $= 1.6\\times10^{-2}$. What is the order in B?",
    choices: ["0", "1", "2", "3"],
    answer: "C",
    hints: [
      "Compare runs 2 and 3 where $[\\mathrm{A}]$ is fixed; rate quadruples when $[\\mathrm{B}]$ doubles.",
    ],
    solution:
      "From runs 2→3, doubling $[\\mathrm{B}]$ multiplies rate by 4 ($1.6\\times10^{-2}/4.0\\times10^{-3}$), so order in B is 2.",
    tags: ["initial rates"],
  },
];