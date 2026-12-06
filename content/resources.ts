/** Official and external resources. Verify dates when updating. */

export const resourcesLastVerified = "2026-12-06";

/** Wording checked against the ACS pages on resourcesLastVerified. */
export const examCycle2027 = {
  examInfoHref: "https://www.acs.org/education/olympiad/prepare-for-exams/exam-information.html",
  programHref: "https://www.acs.org/education/olympiad.html",
  formatChange:
    "From 2027, USNCO will transition Local and National Exam administration to a secure online platform with in-person proctoring organized by ACS Local Section Coordinators. This differs in exam format from previous years, where candidates responded to questions in a handwritten answer booklet; however, the content and standards of the exam remain the same.",
  localWindow: "February 27 – March 2, 2027",
  nationalWindow: "April 16–18, 2027",
  localDelivery:
    "The Local Exam is delivered via online exam systems during proctored, in-person exam sessions organized by ACS Local Section Coordinators.",
  scheduleNote:
    "ACS says the schedule is subject to change. Updates go to USNCO coordinators, the ACS website, and the USNCO student registration platform.",
};

export const officialLinks = [
  {
    title: "U.S. National Chemistry Olympiad (ACS)",
    href: "https://www.acs.org/education/olympiad.html",
    description:
      "Official program overview, 2026–2027 dates, registration, and coordinator information. ACS says the schedule can change.",
  },
  {
    title: "Exam information (2027 format)",
    href: "https://www.acs.org/education/olympiad/prepare-for-exams/exam-information.html",
    description:
      "Local and National Exam structure, and ACS’s description of the move to a secure online platform.",
  },
  {
    title: "Student participation and eligibility",
    href: "https://www.acs.org/education/olympiad/participation-rules.html",
    description:
      "Eligibility and participation rules. Confirm the current season on ACS before registering.",
  },
];

/**
 * Counts and times from the ACS exam information page (checked 2026-12-06).
 * Delivery for 2027 is the online platform in examCycle2027, not paper booklets.
 */
export const nationalExamFormat = {
  local: {
    name: "Local Exam",
    format: "60 multiple-choice questions",
    time: "110 minutes",
  },
  parts: [
    {
      name: "Part I",
      format: "60 multiple-choice questions",
      time: "90 minutes",
    },
    {
      name: "Part II",
      format: "8 written questions on chemical theories and models",
      time: "105 minutes (1 hour 45 minutes)",
    },
    {
      name: "Part III",
      format: "2 laboratory practicals",
      time: "90 minutes",
    },
  ],
  notes: [
    "These counts and times are the structure ACS lists for the exams. The 2027 administration uses the secure online platform, not handwritten answer booklets.",
    "No more than two students from any given school can compete in the National Exam.",
    "Coordinators nominate students for the National Exam. Each local section’s nominee limit depends on how many ACS members it has.",
    "The ACS pages checked on December 6, 2026 do not restate calculator, device, or break rules for the online exams. Confirm those with your local section coordinator. Instructions from the 2026 paper exams, including limits on calculators, should not be assumed to still apply.",
    "This guide does not publish official exams. Ask your ACS local section coordinator for past exams ACS has released.",
  ],
  sources: [
    "ACS exam information page (checked 2026-12-06): https://www.acs.org/education/olympiad/prepare-for-exams/exam-information.html",
    "ACS U.S. National Chemistry Olympiad page, 2026–2027 important dates (checked 2026-12-06): https://www.acs.org/education/olympiad.html",
  ],
};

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
    description:
      "Free, section-level explanations. Useful when a single textbook chapter is too thin or too long.",
  },
  {
    title: "Khan Academy AP Chemistry",
    href: "https://www.khanacademy.org/science/ap-chemistry",
    description:
      "Worked videos for a first course. Enough for Foundations; the National Exam asks for more algebraic and multi-step reasoning.",
  },
  {
    title: "MIT OCW 5.111 Principles of Chemical Science",
    href: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/",
    description:
      "University lecture sequence with problem sets. A reasonable bridge after AP Chemistry.",
  },
  {
    title: "NIST Chemistry WebBook",
    href: "https://webbook.nist.gov/chemistry/",
    description: "Thermochemical and spectroscopic data. Cite the page you used when a problem depends on a tabulated value.",
  },
  {
    title: "IUPAC Gold Book",
    href: "https://goldbook.iupac.org/",
    description: "Standard definitions. Use it when a competition question turns on the meaning of a term.",
  },
  {
    title: "PubChem",
    href: "https://pubchem.ncbi.nlm.nih.gov/",
    description: "Structures, formulas, and basic properties. Not a substitute for a worked solution.",
  },
  {
    title: "Ptable",
    href: "https://ptable.com/",
    description: "Interactive periodic table with trends. The exam provides its own table; this is for study.",
  },
  {
    title: "International Chemistry Olympiad",
    href: "https://www.icho-official.org/",
    description:
      "Official IChO site. Preparatory problems are harder than the USNCO National Exam and are optional until camp-level work.",
  },
];