/** Official and external resources. Verify dates when updating. */

export const resourcesLastVerified = "2025-12-06";

export const officialLinks = [
  {
    title: "U.S. National Chemistry Olympiad (ACS)",
    href: "https://www.acs.org/education/olympiad.html",
    description: "Official program overview, registration, and coordinator information.",
  },
  {
    title: "Student participation and eligibility (2026 rules PDF via ACS local sections)",
    href: "https://www.acs.org/education/olympiad/participation-rules.html",
    description:
      "Eligibility, exam administration, and calculator policies. Always confirm the current year on ACS.",
  },
];

/** Exam format notes sourced from ACS-distributed National Exam instructions (2025–2026 cycle). */
export const nationalExamFormat = {
  parts: [
    {
      name: "Part I",
      format: "60 single-answer multiple-choice questions",
      time: "90 minutes",
    },
    {
      name: "Part II",
      format: "8 written problem-solving / explanation questions",
      time: "105 minutes (1 hour 45 minutes)",
    },
    {
      name: "Part III",
      format: "2 laboratory practical problems",
      time: "90 minutes",
    },
  ],
  notes: [
    "ACS materials state that the three parts may be administered in any order with rest breaks.",
    "Only non-programmable calculators are permitted; internet-capable devices are grounds for disqualification.",
    "National Exam nominees must meet ACS eligibility rules (grade level, citizenship/residency, school limits).",
    "This guide does not publish official exams; obtain past papers through your ACS local section coordinator.",
  ],
  sources: [
    "ACS USNCO National Exam Part I instructions (2026 cycle PDF distributed via ACS)",
    "ACS student eligibility and rules documents for the 2026 competition year",
  ],
};

export const learningLinks = [
  {
    title: "OpenStax Chemistry 2e",
    href: "https://openstax.org/details/books/chemistry-2e",
    description: "Free textbook for core high-school and introductory college topics.",
  },
  {
    title: "IChO preparation reading (international, advanced)",
    href: "https://www.icho-official.org/",
    description: "Useful after National-level fundamentals; not required for the Local Exam.",
  },
];