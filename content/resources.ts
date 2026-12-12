/** Dates, section contacts and exam structure checked against the ACS links below. */
export const resourcesLastVerified = "December 12, 2026";

const program = "https://www.acs.org/education/olympiad";
export const examCycle2027 = {
  programHref: program + ".html",
  examInfoHref: program + "/prepare-for-exams/exam-information.html",
  archive: program + "/prepare-for-exams.html",
  reference: program + "/prepare-for-exams/reference-page.html",
  periodic: program + "/prepare-for-exams/accessible-periodic-table.html",
  eligibility: program + "/rules-and-eligibility.html",
  register: "https://www.usncoreg.acs.org/",
  coordinator: "https://www.usncolookup.acs.org/",
  localWindow: "February 27 – March 2, 2027",
  nationalWindow: "April 16–18, 2027",
};

export const nationalExamFormat = [
  ["Local Exam", "60 multiple-choice questions", 110],
  ["National I", "60 multiple-choice questions", 90],
  ["National II", "8 written problems", 105],
  ["National III", "2 laboratory practicals", 90],
] as const;

export const learningLinks = [
  {
    title: "OpenStax Chemistry 2e",
    href: "https://openstax.org/details/books/chemistry-2e",
    description:
      "Free textbook covering stoichiometry through equilibrium, acids, electrochemistry, and an introduction to organic chemistry.",
  },
  {
    title: "LibreTexts Chemistry",
    href: "https://chem.libretexts.org/",
    description: "Look up a second derivation or a worked example from another textbook.",
  },
  {
    title: "Khan Academy AP Chemistry",
    href: "https://www.khanacademy.org/science/ap-chemistry",
    description:
      "Review a core topic with a short video and exercises before trying an exam problem.",
  },
  {
    title: "MIT OCW 5.111 Principles of Chemical Science",
    href: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    description:
      "Try university problem sets on bonding, thermodynamics, kinetics and equilibrium.",
  },
  {
    title: "NIST Chemistry WebBook",
    href: "https://webbook.nist.gov/chemistry/",
    description: "Look up a formation enthalpy and check whether it is for a gas, liquid or solid.",
  },
  {
    title: "IUPAC Gold Book",
    href: "https://goldbook.iupac.org/",
    description: "Check the formal definition of a chemical term.",
  },
  {
    title: "PubChem",
    href: "https://pubchem.ncbi.nlm.nih.gov/",
    description: "Compare a molecular formula with its two-dimensional structure.",
  },
  {
    title: "Ptable",
    href: "https://ptable.com/",
    description: "Explore a trend across a period or down a group.",
  },
  {
    title: "International Chemistry Olympiad",
    href: "https://www.icho-official.org/",
    description: "Explore the international competition and its past problems.",
  },
];
