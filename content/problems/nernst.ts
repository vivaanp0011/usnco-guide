import type { Problem } from "@/lib/types";

/** Electrochemistry / Nernst equation — original items, math checked at 25 °C unless noted. */
export const nernstProblems: Problem[] = [
  {
    id: "nernst-01",
    topic: "redox",
    topics: ["redox", "electrochemistry"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For a spontaneous galvanic cell at $25^\\circ\\mathrm{C}$, which relation between standard Gibbs energy $\\Delta G^\\circ$ and standard cell potential $E^\\circ_{\\mathrm{cell}}$ is correct? ($n$ = moles of electrons in the balanced cell reaction.)",
    choices: [
      "$\\Delta G^\\circ = -n F E^\\circ_{\\mathrm{cell}}$",
      "$\\Delta G^\\circ = n F E^\\circ_{\\mathrm{cell}}$",
      "$\\Delta G^\\circ = E^\\circ_{\\mathrm{cell}} / (n F)$",
      "$\\Delta G^\\circ = -RT \\ln E^\\circ_{\\mathrm{cell}}$",
    ],
    answer: "A",
    hints: [
      "Spontaneous cells have $E^\\circ_{\\mathrm{cell}} > 0$ and $\\Delta G^\\circ < 0$.",
      "The Faraday constant $F$ links charge in coulombs to moles of electrons.",
    ],
    solution:
      "By definition $\\Delta G^\\circ = -n F E^\\circ_{\\mathrm{cell}}$ for the cell reaction as written with reduction at the cathode.",
    tags: ["thermodynamics"],
  },
  {
    id: "nernst-02",
    topic: "redox",
    topics: ["redox", "Nernst"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{Zn(s) | Zn^{2+}(1.00\\,\\mathrm{M}) \\ || \\ Cu^{2+}(0.10\\,\\mathrm{M}) | Cu(s)}$ at $25^\\circ\\mathrm{C}$, $E^\\circ_{\\mathrm{cell}} = +1.10\\,\\mathrm{V}$ and $n = 2$. Use $E = E^\\circ - (0.0592/n)\\log_{10} Q$ with $Q = [\\mathrm{Zn^{2+}}]/[\\mathrm{Cu^{2+}}]$. Find $E_{\\mathrm{cell}}$ in volts (two decimal places).",
    answer: 1.07,
    tolerance: 0.0049,
    hints: [
      "$\\log_{10} Q = \\log_{10}(1.00/0.10) = 1.0$.",
      "Substitute into the Nernst equation with $n = 2$.",
    ],
    solution:
      "The pure solids drop out of Q. The ion concentration ratio is 1.00/0.10 = 10, so log₁₀Q = 1. That makes the correction negative. The voltage is 1.10 − (0.0592/2) × 1 = 1.0704 V, or **1.07 V**.",
    tags: ["Nernst", "calculation"],
    answerUnit: "V",
    requireUnit: false,
  },
  {
    id: "nernst-03",
    topic: "redox",
    topics: ["redox", "Nernst"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "At $25^\\circ\\mathrm{C}$, $E^\\circ_{\\mathrm{cell}} = +0.76\\,\\mathrm{V}$ for a two-electron cell. Use $\\log_{10} K = n E^\\circ / 0.0592\\,$ V to estimate $\\log_{10} K$ (one decimal place).",
    answer: 25.7,
    tolerance: 0.05,
    hints: [
      "At equilibrium $E_{\\mathrm{cell}} = 0$ and $Q = K$.",
      "Combine $\\Delta G^\\circ = -RT\\ln K$ with $\\Delta G^\\circ = -nFE^\\circ$.",
    ],
    solution:
      "At equilibrium the cell has no net driving force and E = 0. Substituting Q = K in the Nernst equation gives log₁₀K = nE°/0.0592. For two electrons this is 2 × 0.76/0.0592 ≈ **25.7**. This is the logarithm, so K itself is very large.",
    tags: ["equilibrium constant"],
  },
  {
    id: "nernst-04",
    topic: "redox",
    topics: ["redox", "electrochemistry"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Which change **increases** the measured cell potential of $\\mathrm{Zn | Zn^{2+} || Cu^{2+} | Cu}$ at $25^\\circ\\mathrm{C}$ (all other conditions fixed)?",
    choices: [
      "Increasing $[\\mathrm{Zn^{2+}}]$",
      "Decreasing $[\\mathrm{Cu^{2+}}]$",
      "Replacing the copper electrode with platinum",
      "Increasing $[\\mathrm{Cu^{2+}}]$",
    ],
    answer: "D",
    hints: [
      "$Q = [\\mathrm{Zn^{2+}}]/[\\mathrm{Cu^{2+}}]$ for $\\mathrm{Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu}$.",
      "A smaller $Q$ raises $E_{\\mathrm{cell}}$ in the Nernst equation.",
    ],
    solution:
      "Increasing $[\\mathrm{Cu^{2+}}]$ decreases $Q$, so the $-(0.0592/n)\\log Q$ term becomes less negative and $E_{\\mathrm{cell}}$ increases.",
    tags: ["Nernst"],
  },
  {
    id: "nernst-05",
    topic: "redox",
    topics: ["redox", "concentration cell"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "A concentration cell has two $\\mathrm{Ag | Ag^+}$ half-cells at $25^\\circ\\mathrm{C}$ with $[\\mathrm{Ag^+}] = 1.0\\,\\mathrm{M}$ and $0.010\\,\\mathrm{M}$ ($n = 1$). Which electrode is the cathode?",
    choices: [
      "The compartment at $0.010\\,\\mathrm{M}\\ \\mathrm{Ag^+}$",
      "The compartment at $1.0\\,\\mathrm{M}\\ \\mathrm{Ag^+}$",
      "Neither; identical electrodes cannot produce a voltage",
      "Both electrodes are cathodes",
    ],
    answer: "B",
    hints: [
      "$E^\\circ_{\\mathrm{cell}} = 0$ for identical half-reactions; only concentrations differ.",
      "Reduction of $\\mathrm{Ag^+}$ is favored where $[\\mathrm{Ag^+}]$ is higher.",
    ],
    solution:
      "Silver ions are reduced at the cathode (higher $[\\mathrm{Ag^+}]$). Oxidation of $\\mathrm{Ag(s)}$ occurs in the dilute half-cell.",
    tags: ["concentration cell"],
  },
  {
    id: "nernst-06",
    topic: "redox",
    topics: ["redox", "Nernst"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "For the Zn/Zn²⁺ and Cu²⁺/Cu cell, [Zn²⁺] = 1.00 M, E° = 1.100 V, n = 2 and E = 1.040 V at 25 °C. Use 0.0592 V in the base-ten Nernst equation. Find [Cu²⁺] in mol/L to two significant figures.",
    answer: 0.009397,
    tolerance: 0.00013,
    hints: [
      "Solve $\\log_{10} Q = n(E^\\circ - E)/0.0592$.",
      "$Q = [\\mathrm{Zn^{2+}}]/[\\mathrm{Cu^{2+}}]$.",
    ],
    solution:
      "The potential is below E°, so Q must exceed 1. Rearrangement gives log₁₀ Q = 2(1.100 − 1.040)/0.0592 = 2.02703. Thus Q = 106.4 and [Cu²⁺] = 1.00/106.4 = 0.0094 M.",
    tags: ["Nernst", "calculation"],
    answerUnit: "M",
    requireUnit: false,
  },
  {
    id: "nernst-07",
    topic: "redox",
    topics: ["redox", "electrochemistry"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For a given galvanic cell at fixed temperature, which quantity **does not** change when you alter ion concentrations (without changing the electrodes)?",
    choices: [
      "$E_{\\mathrm{cell}}$",
      "$Q$",
      "$E^\\circ_{\\mathrm{cell}}$",
      "The direction of electron flow in the external wire",
    ],
    answer: "C",
    hints: ["Standard potentials depend on the chosen standard states, not on arbitrary dilution."],
    solution:
      "$E^\\circ_{\\mathrm{cell}}$ is a constant for a specified cell reaction at a given temperature. Concentration changes alter $Q$ and therefore $E_{\\mathrm{cell}}$ via the Nernst equation.",
    tags: ["conceptual"],
  },
  {
    id: "nernst-08",
    topic: "redox",
    topics: ["redox", "concentration cell"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "An $\\mathrm{Ag | Ag^+}$ concentration cell at $25^\\circ\\mathrm{C}$ has $[\\mathrm{Ag^+}] = 1.0\\,\\mathrm{M}$ in one compartment and $0.010\\,\\mathrm{M}$ in the other ($n = 1$). Find $E_{\\mathrm{cell}}$ in volts using $E = (0.0592)\\log_{10}(c_{\\mathrm{conc}}/c_{\\mathrm{dil}})$ (two decimal places).",
    answer: 0.12,
    tolerance: 0.00499,
    hints: [
      "$E^\\circ_{\\mathrm{cell}} = 0$ for identical electrodes.",
      "$\\log_{10}(1.0/0.010) = 2.0$.",
    ],
    solution:
      "Ag⁺ is reduced more readily on the concentrated side. The identical standard potentials cancel. The concentration ratio is 1.0/0.010 = 100, which gives log₁₀(100) = 2. Thus E = 0.0592 × 2 = 0.1184 V, or **0.12 V**.",
    tags: ["concentration cell"],
    answerUnit: "V",
    requireUnit: false,
  },
];
