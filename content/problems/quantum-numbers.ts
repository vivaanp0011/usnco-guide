import type { Problem } from "@/lib/types";

export const quantumNumbersProblems: Problem[] = [
  {
    id: "qn-01",
    topic: "atomic",
    topics: ["atomic", "quantum"],
    difficulty: 2,
    examFocus: "foundations",
    type: "mc",
    question:
      "Which set of quantum numbers $(n,\\ell,m_\\ell,m_s)$ is **allowed** for an electron in a hydrogen atom?",
    choices: [
      "$(2, 2, 0, +\\tfrac12)$",
      "$(3, 1, -1, -\\tfrac12)$",
      "$(2, 1, 2, +\\tfrac12)$",
      "$(1, 1, 0, +\\tfrac12)$",
    ],
    answer: "B",
    hints: [
      "$0 \\le \\ell \\le n-1$ and $|m_\\ell| \\le \\ell$; $m_s = \\pm\\tfrac12$ only.",
    ],
    solution:
      "(A) $\\ell=2$ when $n=2$ violates $\\ell \\le n-1$. (C) $|m_\\ell| > \\ell$. (D) $\\ell=1$ when $n=1$ is impossible. (B) satisfies all rules.",
    tags: ["rules"],
  },
  {
    id: "qn-02",
    topic: "atomic",
    topics: ["atomic", "configuration"],
    difficulty: 2,
    examFocus: "foundations",
    type: "mc",
    question: "What is the ground-state **electron configuration** of neutral sulfur ($Z=16$)?",
    choices: [
      "$1s^2 2s^2 2p^6 3s^2 3p^2$",
      "$1s^2 2s^2 2p^6 3s^2 3p^4$",
      "$1s^2 2s^2 2p^6 3s^2 3d^4$",
      "$1s^2 2s^2 2p^6 3p^4$",
    ],
    answer: "B",
    hints: ["Fill subshells in aufbau order before electrons enter $3d$ in the ground state."],
    solution: "Sulfur has 16 electrons: $1s^2 2s^2 2p^6 3s^2 3p^4$. The $3d$ subshell is empty in the ground state.",
    tags: ["config"],
  },
  {
    id: "qn-03",
    topic: "atomic",
    topics: ["atomic", "orbitals"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "How many **orbitals** belong to a subshell with $\\ell = 2$?",
    choices: ["3", "5", "7", "9"],
    answer: "B",
    hints: ["Count distinct $m_\\ell$ values: $2\\ell + 1$."],
    solution: "For $\\ell=2$ (a $d$ subshell), there are $2\\ell+1 = 5$ orbitals.",
    tags: ["orbitals"],
  },
  {
    id: "qn-04",
    topic: "atomic",
    topics: ["atomic", "unpaired"],
    difficulty: 2,
    examFocus: "local",
    type: "numeric",
    question:
      "How many **unpaired electrons** does a ground-state neutral nitrogen atom ($Z=7$) have?",
    answer: 3,
    tolerance: 0,
    hints: [
      "Configuration ends in $2p^3$; apply Hund's rule in the $2p$ subshell.",
    ],
    solution:
      "N is $1s^2 2s^2 2p^3$. The three $2p$ electrons occupy separate orbitals with parallel spins → **3** unpaired electrons.",
    tags: ["unpaired"],
  },
  {
    id: "qn-05",
    topic: "atomic",
    topics: ["atomic", "quantum"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "For $n=4$, how many **different** $\\ell$ values are possible?",
    choices: ["3", "4", "5", "16"],
    answer: "B",
    hints: ["$\\ell = 0, 1, \\ldots, n-1$."],
    solution: "When $n=4$, $\\ell$ can be $0,1,2,3$ — **four** values.",
    tags: ["n l"],
  },
  {
    id: "qn-06",
    topic: "atomic",
    topics: ["atomic", "configuration"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Which neutral atom in the ground state has a **half-filled** $p$ subshell?",
    choices: ["Be ($Z=4$)", "C ($Z=6$)", "N ($Z=7$)", "O ($Z=8$)"],
    answer: "C",
    hints: ["Half-filled means $p^3$ with three degenerate orbitals each singly occupied."],
    solution:
      "N is $[\\mathrm{He}]2s^2 2p^3$, the classic half-filled $2p$ case. C is $2p^2$; O is $2p^4$.",
    tags: ["Hund"],
  },
  {
    id: "qn-07",
    topic: "atomic",
    topics: ["atomic", "ions"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "What is the ground-state configuration of the **$\\mathrm{Fe^{3+}}$** ion ($Z=26$ for Fe)?",
    choices: [
      "$[\\mathrm{Ar}]3d^5$",
      "$[\\mathrm{Ar}]3d^7$",
      "$[\\mathrm{Ar}]4s^2 3d^3$",
      "$[\\mathrm{Ar}]3d^6 4s^1$",
    ],
    answer: "A",
    hints: [
      "Remove electrons from neutral Fe starting with the **4s** before **3d**.",
      "Fe$^{3+}$ has removed three electrons from neutral Fe.",
    ],
    solution:
      "Neutral Fe is $[\\mathrm{Ar}]4s^2 3d^6$. Fe$^{3+}$ loses three electrons → $4s^0 3d^5$ → $[\\mathrm{Ar}]3d^5$.",
    tags: ["ions"],
  },
  {
    id: "qn-08",
    topic: "atomic",
    topics: ["atomic", "quantum"],
    difficulty: 3,
    examFocus: "national",
    type: "mc",
    question:
      "Which orbital label is **not** possible?",
    choices: ["$3d_{xy}$", "$4f$", "$2g$", "$1s$"],
    answer: "C",
    hints: ["For given $n$, $\\ell$ runs from $0$ to $n-1$; letter codes map $s,p,d,f,\\ldots$."],
    solution:
      "When $n=2$, allowed $\\ell$ are $0$ and $1$ only ($2s$ and $2p$). There is no $2g$ orbital ($\\ell=4$ would require $n \\ge 5$).",
    tags: ["labels"],
  },
];