import type { Problem } from "@/lib/types";

/** Electrochemistry / Nernst equation — original items, math checked at 25 °C unless noted. */
export const nernstProblems: Problem[] = [
  {
    id: "nernst-01",
    title: "For a spontaneous galvanic cell at 25 circ C, which relation between …",
    topic: "redox",
    topics: ["redox", "electrochemistry"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "For a spontaneous galvanic cell at $25^\\circ\\mathrm{C}$, which relation between standard Gibbs energy $\\Delta G^\\circ$ and standard cell potential $E^\\circ_{\\mathrm{cell}}$ is correct? ($n$ = moles of electrons in the balanced cell reaction.)",
    choices: [
      "$\\Delta G^\\circ = n F E^\\circ_{\\mathrm{cell}}$",
      "$\\Delta G^\\circ = -n F E^\\circ_{\\mathrm{cell}}$",
      "$\\Delta G^\\circ = E^\\circ_{\\mathrm{cell}} / (n F)$",
      "$\\Delta G^\\circ = -RT \\ln E^\\circ_{\\mathrm{cell}}$",
    ],
    answer: "B",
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
    title: "For Zn(s) | Zn 2+(1.00 , M) || Cu 2+ (0.10 , M) | Cu(s) at 25 circ C,…",
    topic: "redox",
    topics: ["redox", "Nernst"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{Zn(s) | Zn^{2+}(1.00\\,\\mathrm{M}) \\ || \\ Cu^{2+}(0.10\\,\\mathrm{M}) | Cu(s)}$ at $25^\\circ\\mathrm{C}$, $E^\\circ_{\\mathrm{cell}} = +1.10\\,\\mathrm{V}$ and $n = 2$. Use $E = E^\\circ - (0.0592/n)\\log_{10} Q$ with $Q = [\\mathrm{Zn^{2+}}]/[\\mathrm{Cu^{2+}}]$. Find $E_{\\mathrm{cell}}$ in volts (two decimal places).",
    answer: 1.07,
    tolerance: 0.02,
    hints: [
      "$\\log_{10} Q = \\log_{10}(1.00/0.10) = 1.0$.",
      "Substitute into the Nernst equation with $n = 2$.",
    ],
    solution:
      "$E = 1.10 - (0.0592/2)(1.0) = 1.10 - 0.0296 \\approx 1.07\\,\\mathrm{V}$.",
    tags: ["Nernst", "calculation"],
  },
  {
    id: "nernst-03",
    title: "At 25 circ C, E circ cell = +0.76 , V for a two-electron cell. Use lo…",
    topic: "redox",
    topics: ["redox", "Nernst"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "At $25^\\circ\\mathrm{C}$, $E^\\circ_{\\mathrm{cell}} = +0.76\\,\\mathrm{V}$ for a two-electron cell. Use $\\log_{10} K = n E^\\circ / 0.0592\\,$ V to estimate $\\log_{10} K$ (one decimal place).",
    answer: 25.7,
    tolerance: 0.3,
    hints: [
      "At equilibrium $E_{\\mathrm{cell}} = 0$ and $Q = K$.",
      "Combine $\\Delta G^\\circ = -RT\\ln K$ with $\\Delta G^\\circ = -nFE^\\circ$.",
    ],
    solution:
      "$\\log_{10} K = (2)(0.76)/0.0592 \\approx 25.7$.",
    tags: ["equilibrium constant"],
  },
  {
    id: "nernst-04",
    title: "Which change increases the measured cell potential of Zn | Zn 2+ || C…",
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
      "Increasing $[\\mathrm{Cu^{2+}}]$",
      "Replacing the copper electrode with platinum",
    ],
    answer: "C",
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
    title: "A concentration cell has two Ag | Ag + half-cells at 25 circ C with […",
    topic: "redox",
    topics: ["redox", "concentration cell"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "A concentration cell has two $\\mathrm{Ag | Ag^+}$ half-cells at $25^\\circ\\mathrm{C}$ with $[\\mathrm{Ag^+}] = 1.0\\,\\mathrm{M}$ and $0.010\\,\\mathrm{M}$ ($n = 1$). Which electrode is the cathode?",
    choices: [
      "The compartment at $1.0\\,\\mathrm{M}\\ \\mathrm{Ag^+}$",
      "The compartment at $0.010\\,\\mathrm{M}\\ \\mathrm{Ag^+}$",
      "Neither; identical electrodes cannot produce a voltage",
      "Both electrodes are cathodes",
    ],
    answer: "A",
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
    title: "For Zn | Zn 2+(1.00 , M) || Cu 2+ | Cu at 25 circ C, E circ = 1.10 , …",
    topic: "redox",
    topics: ["redox", "Nernst"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "For $\\mathrm{Zn | Zn^{2+}(1.00\\,\\mathrm{M}) || Cu^{2+} | Cu}$ at $25^\\circ\\mathrm{C}$, $E^\\circ = 1.10\\,\\mathrm{V}$, $n = 2$, and $E_{\\mathrm{cell}} = 1.04\\,\\mathrm{V}$. Find $[\\mathrm{Cu^{2+}}]$ in $\\mathrm{M}$ (two significant figures).",
    answer: 0.0093,
    tolerance: 0.0008,
    hints: [
      "Solve $\\log_{10} Q = n(E^\\circ - E)/0.0592$.",
      "$Q = [\\mathrm{Zn^{2+}}]/[\\mathrm{Cu^{2+}}]$.",
    ],
    solution:
      "$\\log_{10} Q = 2(1.10 - 1.04)/0.0592 \\approx 2.03$, so $Q \\approx 10^{2.03} \\approx 107$. With $[\\mathrm{Zn^{2+}}] = 1.00\\,\\mathrm{M}$, $[\\mathrm{Cu^{2+}}] = 1.00/107 \\approx 0.0093\\,\\mathrm{M}$.",
    tags: ["Nernst", "calculation"],
  },
  {
    id: "nernst-07",
    title: "For a given galvanic cell at fixed temperature, which quantity does n…",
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
    hints: [
      "Standard potentials depend on the chosen standard states, not on arbitrary dilution.",
    ],
    solution:
      "$E^\\circ_{\\mathrm{cell}}$ is a constant for a specified cell reaction at a given temperature. Concentration changes alter $Q$ and therefore $E_{\\mathrm{cell}}$ via the Nernst equation.",
    tags: ["conceptual"],
  },
  {
    id: "nernst-08",
    title: "An Ag | Ag + concentration cell at 25 circ C has [ Ag +] = 1.0 , M in…",
    topic: "redox",
    topics: ["redox", "concentration cell"],
    difficulty: 3,
    examFocus: "national",
    type: "numeric",
    question:
      "An $\\mathrm{Ag | Ag^+}$ concentration cell at $25^\\circ\\mathrm{C}$ has $[\\mathrm{Ag^+}] = 1.0\\,\\mathrm{M}$ in one compartment and $0.010\\,\\mathrm{M}$ in the other ($n = 1$). Find $E_{\\mathrm{cell}}$ in volts using $E = (0.0592)\\log_{10}(c_{\\mathrm{conc}}/c_{\\mathrm{dil}})$ (two decimal places).",
    answer: 0.12,
    tolerance: 0.02,
    hints: [
      "$E^\\circ_{\\mathrm{cell}} = 0$ for identical electrodes.",
      "$\\log_{10}(1.0/0.010) = 2.0$.",
    ],
    solution:
      "$E = 0.0592 \\times 2.0 = 0.118\\,\\mathrm{V} \\approx 0.12\\,\\mathrm{V}$.",
    tags: ["concentration cell"],
  },
];