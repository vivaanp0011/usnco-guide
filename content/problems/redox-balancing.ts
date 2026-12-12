import type { Problem } from "@/lib/types";

export const redoxBalancingProblems: Problem[] = [
  {
    id: "rb-01",
    topic: "redox",
    topics: ["redox", "oxidation-state"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "What is the oxidation state of manganese in $\\mathrm{KMnO_4}$?",
    choices: ["$+2$", "$+4$", "$+6$", "$+7$"],
    answer: "D",
    hints: ["O is $-2$; K is $+1$; sum to zero for the neutral compound."],
    solution:
      "Four oxygens contribute −8 and the potassium contributes +1. The formula unit has zero net charge, so manganese must supply the remaining +7. The permanganate ion on its own has charge −1.",
    tags: ["oxidation-state"],
  },
  {
    id: "rb-02",
    topic: "redox",
    topics: ["redox", "oxidation-state"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "In $\\mathrm{Cr_2O_7^{2-}}$, what is the oxidation state of chromium?",
    choices: ["$+3$", "$+6$", "$+7$", "$+12$"],
    answer: "B",
    hints: ["O is $-2$; overall charge $-2$ on the ion."],
    solution:
      "The seven oxygen atoms contribute −14 in total. To reach the charge of −2 on the ion, the two chromium atoms together must contribute +12. Each chromium is therefore **+6**.",
    tags: ["oxidation-state"],
  },
  {
    id: "rb-03",
    topic: "redox",
    topics: ["redox", "half-reactions"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "In acidic solution, which half-reaction correctly balances reduction of $\\mathrm{Fe^{3+}}$ to $\\mathrm{Fe^{2+}}$?",
    choices: [
      "$\\mathrm{Fe^{3+} + e^- \\rightarrow Fe^{2+}}$",
      "$\\mathrm{Fe^{3+} \\rightarrow Fe^{2+} + e^-}$",
      "$\\mathrm{Fe^{3+} + 3e^- \\rightarrow Fe}$",
      "$\\mathrm{Fe^{2+} \\rightarrow Fe^{3+} + e^-}$",
    ],
    answer: "A",
    hints: ["Reduction gains electrons; charge and atoms must balance."],
    solution:
      "The iron atom is already balanced. Adding one electron to the Fe³⁺ side lowers the total charge there from +3 to +2. That matches the product and represents reduction. No H₂O or H⁺ is needed.",
    tags: ["half-reactions"],
  },
  {
    id: "rb-04",
    topic: "redox",
    topics: ["redox", "balancing"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "After balancing in acidic solution, what is the stoichiometric coefficient of $\\mathrm{H_2O}$ in the full reaction\n$\\mathrm{MnO_4^- + Fe^{2+} \\rightarrow Mn^{2+} + Fe^{3+}}$?",
    choices: ["0", "1", "4", "8"],
    answer: "C",
    hints: [
      "Balance Mn reduction with $\\mathrm{H^+}$ and $\\mathrm{H_2O}$; combine with Fe oxidation ($1e^-$ each).",
    ],
    solution:
      "All four oxygen atoms on the left become **four H₂O** on the right. Add eight H⁺ to the left for hydrogen balance. Mn gains five electrons, and five Fe²⁺ ions each lose one.\n\nThe balanced equation is MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. The charge is +17 on each side.",
    tags: ["balancing"],
  },
  {
    id: "rb-05",
    topic: "redox",
    topics: ["redox", "oxidizing-agent"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "In $\\mathrm{Zn(s) + Cu^{2+}(aq) \\rightarrow Zn^{2+}(aq) + Cu(s)}$, which species is the **oxidizing agent**?",
    choices: [
      "$\\mathrm{Zn(s)}$",
      "$\\mathrm{Cu(s)}$",
      "$\\mathrm{Zn^{2+}}$",
      "$\\mathrm{Cu^{2+}}$",
    ],
    answer: "D",
    hints: ["The oxidizing agent is reduced."],
    solution:
      "$\\mathrm{Cu^{2+}}$ gains electrons to form $\\mathrm{Cu(s)}$; it is reduced and acts as oxidizing agent.",
    tags: ["agents"],
  },
  {
    id: "rb-06",
    topic: "redox",
    topics: ["redox", "balancing"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "When $\\mathrm{Cl_2}$ disproportionates in basic solution to $\\mathrm{Cl^-}$ and $\\mathrm{ClO^-}$, how many **moles** of electrons are transferred per mole of $\\mathrm{Cl_2}$ consumed?",
    answer: 1,
    tolerance: 0,
    hints: ["Each Cl in $\\mathrm{Cl_2}$ goes to $-1$ and $+1$; net change balances electrons."],
    solution:
      "One chlorine atom goes from 0 to −1 and one from 0 to +1. The electron lost by the second is the same electron gained by the first. The transfer is 1 mol of electrons per mole of Cl₂.",
    tags: ["disproportionation"],
    answerUnit: "mol",
    requireUnit: false,
  },
  {
    id: "rb-07",
    topic: "redox",
    topics: ["redox", "stoichiometry"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "Acidic $\\mathrm{KMnO_4}$ titration: $25.0\\,\\mathrm{mL}$ of $0.0200\\,\\mathrm{M}$ $\\mathrm{Fe^{2+}}$ requires how many **milliliters** of $0.0100\\,\\mathrm{M}$ $\\mathrm{MnO_4^-}$? Use the 1:5 mole ratio $\\mathrm{MnO_4^- : Fe^{2+}}$ from the balanced acidic reaction.",
    answer: 10,
    tolerance: 0.08,
    hints: [
      "$n_{\\mathrm{Fe}} = 0.0250 \\times 0.0200$; divide by 5 for $\\mathrm{MnO_4^-}$; divide by $0.0100$ for volume in L, then mL.",
    ],
    solution:
      "$n_{\\mathrm{Fe}} = 5.00 \\times 10^{-4}\\,\\mathrm{mol}$ → $n_{\\mathrm{Mn}} = 1.00 \\times 10^{-4}\\,\\mathrm{mol}$ → $V = 0.0100\\,\\mathrm{L} = 10.0\\,\\mathrm{mL}$.",
    tags: ["titration"],
    answerUnit: "mL",
    requireUnit: false,
  },
  {
    id: "rb-08",
    topic: "redox",
    topics: ["redox", "oxidation-state"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "Which element is **oxidized** when $\\mathrm{H_2S}$ reacts with $\\mathrm{O_2}$ to form $\\mathrm{SO_2}$ and $\\mathrm{H_2O}$?",
    choices: ["H", "S", "O", "None"],
    answer: "B",
    hints: [
      "Assign H its usual +1 and oxygen its usual −2 in the products. Remember the oxidation number of an element in its free state.",
    ],
    solution:
      "In H₂S the two hydrogens contribute +2, so S is −2. In SO₂ the oxygen atoms contribute −4, so S is +4. This increase by six identifies **sulfur** as the element oxidized. Oxygen falls from 0 to −2.",
    tags: ["oxidation-state"],
  },
];
