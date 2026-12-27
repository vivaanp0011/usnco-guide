import type { Problem } from "@/lib/types";

export const vaporPressureProblems: Problem[] = [
  {
    id: "vp-01",
    topic: "states",
    topics: [
      "states",
      "vapor-pressure"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question: "The vapor pressure of a liquid doubles between 20.0 °C and 30.0 °C. Find its enthalpy of vaporization in kJ/mol.",
    tolerance: 0.5,
    answerUnit: "kJ/mol",
    "requireUnit": false,
    answer: 51.2,
    hints: [
      "Use kelvin and ln 2."
    ],
    solution: "ΔH = 8.314 ln 2 / (1/293.15 − 1/303.15) = 51.2 kJ/mol."
  },
  {
    id: "vp-02",
    topic: "states",
    topics: [
      "states",
      "vapor-pressure"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question: "A liquid has a normal boiling point of 80.0 °C and an enthalpy of vaporization of 31.0 kJ/mol. Estimate its vapor pressure at 25.0 °C in torr.",
    tolerance: 2,
    answerUnit: "torr",
    "requireUnit": false,
    answer: 108,
    hints: [
      "The boiling point gives 760 torr at 353.15 K."
    ],
    solution: "ln(P/760) = −(31000/8.314)(1/298.15 − 1/353.15) = −1.948, so P = 108 torr."
  },
  {
    id: "vp-03",
    topic: "states",
    topics: [
      "states",
      "vapor-pressure"
    ],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question: "A plot of ln P against 1/T for a liquid has a slope of −4.50 × 10³ K. What is its enthalpy of vaporization?",
    choices: [
      "0.541 kJ/mol",
      "4.50 kJ/mol",
      "37.4 kJ/mol",
      "86.1 kJ/mol"
    ],
    answer: "C",
    hints: [
      "The slope is −ΔH/R."
    ],
    solution: "ΔH = 4500 × 8.314 = 37.4 kJ/mol. The plot uses natural logarithms, so no factor of 2.303 belongs here."
  },
  {
    id: "vp-04",
    topic: "states",
    topics: [
      "states",
      "vapor-pressure"
    ],
    difficulty: 3,
    examFocus: "both",
    type: "mc",
    question: "A piston holds liquid water and its vapor at 50 °C. The gas volume is halved at constant temperature and some liquid remains. What happens to the vapor pressure once equilibrium returns?",
    choices: [
      "It doubles",
      "It halves",
      "It is unchanged",
      "It rises, but by less than double"
    ],
    answer: "C",
    hints: [
      "What sets the vapor pressure of a pure liquid?"
    ],
    solution: "Vapor condenses until the pressure returns to the value set by the temperature."
  },
  {
    id: "vp-05",
    topic: "states",
    topics: [
      "states",
      "vapor-pressure"
    ],
    difficulty: 4,
    examFocus: "both",
    type: "numeric",
    question: "You place 0.0200 mol of water in an empty 2.00 L flask at 60.0 °C, where the vapor pressure of water is 149 torr. How many moles stay liquid at equilibrium? Neglect the volume of the liquid.",
    tolerance: 0.0001,
    answerUnit: "mol",
    "requireUnit": false,
    answer: 0.00566,
    hints: [
      "First find how many moles of vapor fill the flask at 149 torr."
    ],
    solution: "n = PV/RT = (149/760)(2.00)/(0.08206 × 333.15) = 0.0143 mol of vapor. That leaves 0.0200 − 0.0143 = 0.0057 mol of liquid."
  }
];
