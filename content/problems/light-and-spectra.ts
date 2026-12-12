import type { Problem } from "@/lib/types";

export const lightAndSpectraProblems: Problem[] = [
  {
    id: "spec-01",
    topic: "atomic",
    topics: ["atomic", "light-and-spectra"],
    difficulty: 1,
    examFocus: "both",
    type: "mc",
    question:
      "A source is changed from 600 nm to 400 nm while delivering the same number of photons per second. What happens to the power carried by the beam?",
    choices: [
      "It falls to two thirds.",
      "It stays the same.",
      "It rises by a factor of 2.25.",
      "It rises by a factor of 1.50.",
    ],
    answer: "D",
    hints: ["Compare the energy of one photon at the two wavelengths."],
    solution:
      "Power equals photon rate times energy per photon. The rate is fixed, so the ratio is (hc/400)/(hc/600) = 600/400 = 1.50.",
  },
  {
    id: "spec-02",
    topic: "atomic",
    topics: ["atomic", "light-and-spectra"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "For hydrogen, Eₙ = −13.6/n² eV. Find the shortest limiting wavelength in nm for transitions that end at n = 2. Take hc = 1240 eV nm.",
    answer: 364.706,
    tolerance: 0.8,
    answerUnit: "nm",
    requireUnit: false,
    hints: [
      "The shortest wavelength corresponds to the largest energy drop.",
      "At the series limit the starting energy approaches 0 eV.",
    ],
    solution:
      "The final energy is −3.40 eV. A fall from the ionization limit releases 3.40 eV, so the limiting wavelength is 1240/3.40 = 365 nm. The finite starting levels all give longer wavelengths.",
  },
  {
    id: "spec-03",
    topic: "atomic",
    topics: ["atomic", "light-and-spectra"],
    difficulty: 2,
    examFocus: "both",
    type: "mc",
    question:
      "A simplified photoelectron spectrum of a neutral, ground-state atom has three peaks with corrected areas 2, 2 and 4 in order from highest to lowest binding energy. Which atom fits?",
    choices: ["O", "C", "Ne", "Mg"],
    answer: "A",
    hints: ["Assign the peaks to subshells, starting with the most strongly bound electrons."],
    solution:
      "The peaks correspond to 1s² 2s² 2p⁴. The total is eight electrons. A neutral atom with eight electrons is oxygen.",
  },
  {
    id: "spec-04",
    topic: "atomic",
    topics: ["atomic", "light-and-spectra"],
    difficulty: 3,
    examFocus: "both",
    type: "numeric",
    question:
      "A dye gives absorbance 0.700 in a 1.00 cm cuvette. At the same wavelength a diluted sample gives 0.280 in a 2.00 cm cuvette. What fraction of the initial concentration remains?",
    answer: 0.2,
    tolerance: 0.003,
    hints: ["Concentration is proportional to absorbance divided by path length."],
    solution:
      "Divide the corrected absorbances. (0.280/2.00)/(0.700/1.00) = 0.200. Comparing the absorbances directly would ignore the doubled path length.",
  },
  {
    id: "spec-05",
    topic: "atomic",
    topics: ["atomic", "light-and-spectra"],
    difficulty: 4,
    examFocus: "national",
    type: "numeric",
    question:
      "A calibration line is A = 0.020 + 2400c, with c in M. A 2.00 mL aliquot diluted to 50.00 mL transmits 25.0% of the blank intensity. Find the original concentration in M.",
    answer: 0.0060631,
    tolerance: 0.00004,
    answerUnit: "M",
    requireUnit: false,
    hints: [
      "Convert percent transmittance to a fraction before taking a logarithm.",
      "Find the diluted concentration using the intercept. Then undo the dilution.",
    ],
    solution:
      "The absorbance is −log₁₀(0.250) = 0.60206. The diluted concentration is (0.60206 − 0.020)/2400 = 2.425 × 10⁻⁴ M. Multiply by 50.00/2.00 to recover 6.06 × 10⁻³ M.",
  },
];
