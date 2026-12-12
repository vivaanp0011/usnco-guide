import type { Problem } from "@/lib/types";

export const phaseEnergyProblems: Problem[] = [
  {
    id: "heat-01",
    topic: "thermo",
    topics: ["thermo", "phase-energy"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "A pure solid at its melting point absorbs heat at constant pressure. Solid and liquid are both present throughout. Which statement is true?",
    choices: [
      "The enthalpy and temperature both increase",
      "The temperature stays fixed as the liquid fraction increases",
      "No heat crosses the boundary",
      "The entropy of the sample falls",
    ],
    answer: "B",
    hints: ["Two phases are present at equilibrium while heat is entering."],
    solution:
      "The incoming heat converts some solid into liquid. The enthalpy and entropy of the sample increase at constant temperature while both phases remain.",
  },
  {
    id: "heat-02",
    topic: "thermo",
    topics: ["thermo", "phase-energy"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "A substance has twice the heat capacity in its liquid phase as in its solid phase. After melting is complete, heater power is tripled relative to the original solid-heating stage. What is the ratio of liquid to solid slopes on a temperature-versus-time graph?",
    answer: 1.5,
    tolerance: 0.005,
    hints: ["Write the temperature rise per second in terms of supplied power and heat capacity."],
    solution:
      "The slope is power divided by heat capacity. The liquid gets three times the power and has twice the heat capacity, giving a slope ratio of 3/2 = 1.50.",
  },
  {
    id: "heat-03",
    topic: "thermo",
    topics: ["thermo", "phase-energy"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "A solid melts at 36.85 °C. Its molar enthalpy of fusion is 8.680 kJ/mol. Find the molar entropy change for melting at this temperature in J/(mol·K).",
    answer: 28,
    tolerance: 0.06,
    answerUnit: "J/(mol·K)",
    requireUnit: false,
    hints: [
      "At equilibrium the two phases have the same molar Gibbs energy.",
      "Use the absolute melting temperature.",
    ],
    solution:
      "Set ΔH − TΔS = 0 for fusion at equilibrium. The temperature is 310.00 K. Then ΔS = 8680/310.00 = 28.0 J/(mol·K), positive for melting.",
  },
  {
    id: "heat-04",
    topic: "thermo",
    topics: ["thermo", "phase-energy"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "30.0 g of ice at −10.0 °C meets 80.0 g of water at 20.0 °C in an insulated cup. How many grams of ice remain? Use heat capacities of 2.10 and 4.18 J/(g·K) for ice and water, respectively, and fusion energy 334 J/g. Assume melting at 0 °C.",
    answer: 11.86,
    tolerance: 0.06,
    answerUnit: "g",
    requireUnit: false,
    hints: [
      "Bring each sample to the melting temperature in a heat balance.",
      "Spend any excess heat on melting. Subtract the melted mass from the initial mass.",
    ],
    solution:
      "The water supplies 80.0 × 4.18 × 20.0 = 6688 J. Warming the ice to 0 °C takes 630 J. The difference, 6058 J, melts 6058/334 = 18.14 g. There are 30.0 − 18.14 = 11.86 g of ice left.",
  },
  {
    id: "heat-05",
    topic: "thermo",
    topics: ["thermo", "phase-energy"],
    difficulty: 4,
    examFocus: "national",
    type: "mc",
    question:
      "An ideal gas expands in either of two ways between the same initial and final volumes. Both paths are adiabatic. I is reversible and II is a free expansion into vacuum. Compare the gas entropy changes.",
    choices: [
      "Both vanish",
      "Both are positive",
      "I is positive and II vanishes",
      "I vanishes and II is positive",
    ],
    answer: "D",
    hints: [
      "Which path permits using the actual heat as reversible heat?",
      "For a free expansion of an ideal gas, internal energy and temperature are unchanged, but more volume is available.",
    ],
    solution:
      "On path I, every δqrev/T is zero, so ΔS = 0. Free expansion is irreversible. The gas does no work and its temperature stays fixed, so an equivalent reversible isothermal path gives ΔS = nR ln(Vfinal/Vinitial) > 0.",
  },
];
