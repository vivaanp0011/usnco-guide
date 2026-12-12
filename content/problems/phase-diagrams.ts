import type { Problem } from "@/lib/types";

export const phaseDiagramsProblems: Problem[] = [
  {
    id: "pd-01",
    topic: "states",
    topics: ["states", "phase-diagrams"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "On a one-component phase diagram, how many phases can coexist in equilibrium at an ordinary **triple point**?",
    choices: ["1", "2", "3", "4"],
    answer: "C",
    hints: ["Triple point = solid, liquid, and gas in mutual equilibrium."],
    solution:
      "A pure substance at its ordinary triple point has **three** phases in equilibrium. The solid–liquid, liquid–gas and solid–gas boundaries all meet at this one pair of temperature and pressure values.",
    tags: ["triple-point"],
  },
  {
    id: "pd-02",
    topic: "states",
    topics: ["states", "phase-diagrams"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "For $\\mathrm{H_2O}$, the slope of the solid–liquid coexistence curve is **negative**. What does that imply?",
    choices: [
      "Increasing pressure favors liquid water near melting.",
      "Ice is denser than liquid water near melting.",
      "The melting temperature rises as pressure increases.",
      "The liquid has lower entropy than ice at melting.",
    ],
    answer: "A",
    hints: ["Negative Clapeyron slope: denser liquid is stable at higher pressure for water."],
    solution:
      "Water expands on freezing; applying pressure favors the denser liquid phase, lowering the melting point slightly.",
    tags: ["water"],
  },
  {
    id: "pd-03",
    topic: "states",
    topics: ["states", "imf"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which substance is expected to have the **highest** normal boiling point?",
    choices: ["$\\mathrm{CH_4}$", "$\\mathrm{NH_3}$", "$\\mathrm{HCl}$", "$\\mathrm{Ar}$"],
    answer: "B",
    hints: ["Compare hydrogen bonding versus dispersion-only forces."],
    solution:
      "$\\mathrm{NH_3}$ has strong hydrogen bonding; the others rely mainly on weaker London dispersion (and dipole–dipole for HCl).",
    tags: ["imf"],
  },
  {
    id: "pd-04",
    topic: "states",
    topics: ["states", "phase-diagrams"],
    difficulty: 3,
    examFocus: "local",
    type: "mc",
    question:
      "A sample of pure liquid is heated at a pressure between its triple-point and critical pressures. Which boundary is crossed on heating until a second phase appears?",
    choices: ["Solid–liquid", "The critical point", "Solid–gas", "Liquid–gas"],
    answer: "D",
    hints: [
      "Follow a constant-pressure path toward higher temperature starting in the liquid region.",
    ],
    solution:
      "On a diagram with temperature horizontal, follow a constant-pressure line to the right. It leaves the liquid region across the **liquid–gas boundary**, where a vapor phase appears. Below the critical pressure, liquid and vapor are distinct.",
    tags: ["reading"],
  },
  {
    id: "pd-05",
    topic: "states",
    topics: ["states", "imf"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which interaction is primarily responsible for the high surface tension of water?",
    choices: ["Hydrogen bonding", "Ion–dipole", "London dispersion", "Metallic bonding"],
    answer: "A",
    hints: ["Network of strong directional intermolecular attractions at the surface."],
    solution:
      "Cohesive hydrogen bonds at the air–water interface require energy to break, producing large surface tension.",
    tags: ["imf"],
  },
  {
    id: "pd-06",
    topic: "states",
    topics: ["states", "phase-diagrams"],
    difficulty: 3,
    examFocus: "local",
    type: "numeric",
    question:
      "At −60 °C the equilibrium sublimation pressure of a pure substance is 50 mmHg. Its triple-point temperature is −40 °C. How many stable phases are present at −60 °C and a fixed pressure of 40 mmHg?",
    answer: 1,
    tolerance: 0,
    hints: [
      "First locate the triple point. Can liquid be stable at this lower temperature?",
      "Two phases coexist on the line. Is the point on that line, above it or below it?",
    ],
    solution:
      "At −60 °C the solid and vapor coexist at 50 mmHg. A pressure of 40 mmHg is below that boundary, in the vapor region. Only one phase is stable.",
    tags: ["reading"],
    commonWrongApproaches:
      "If solid remains in a sealed container, sublimation may raise the pressure. Here the external pressure is fixed.",
  },
  {
    id: "pd-07",
    topic: "states",
    topics: ["states", "solids"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question: "Which solid type is typically an **electrical conductor** as a pure bulk sample?",
    choices: ["Molecular ice", "Network covalent quartz", "Metallic sodium", "Ionic NaCl"],
    answer: "C",
    hints: ["Delocalized electrons in metals carry current."],
    solution:
      "In solid sodium, mobile electrons carry current. The ions in solid NaCl are held in lattice sites. Neither pure ice nor quartz supplies a comparable density of mobile carriers.",
    tags: ["solids"],
  },
  {
    id: "pd-08",
    topic: "states",
    topics: ["states", "phase-diagrams"],
    difficulty: 2,
    examFocus: "local",
    type: "mc",
    question:
      "A pure fluid is above both its critical temperature and its critical pressure. What region of the phase diagram is this?",
    choices: ["Azeotrope", "Triple point", "Eutectic", "Supercritical fluid region"],
    answer: "D",
    hints: ["Beyond $T_c$ and $P_c$, liquid and gas become indistinguishable."],
    solution:
      "Beyond both critical coordinates the material is a supercritical fluid. Above the critical temperature alone there is no sharp liquid–gas transition, but the pressure can still be low.",
    tags: ["critical-point"],
  },
];
