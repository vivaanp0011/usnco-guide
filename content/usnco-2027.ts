/**
 * 2027 dates and format. Only facts already checked against ACS pages
 * (see content/resources.ts, verified 2026-12-06). No device, fee, or
 * answer-entry claims.
 */

export const usnco2027Path = "/usnco-2027";

export const usnco2027Title = "USNCO 2027 dates and format";

export const usnco2027Description =
  "USNCO 2027 dates: Local Exam February 27 to March 2, National Exam April 16 to 18. Secure online testing with in-person proctoring.";

export const usnco2027Faqs = [
  {
    question: "When is the USNCO Local Exam in 2027?",
    answer:
      "ACS lists the Local Exam window as February 27 to March 2, 2027. Your local section coordinator sets the session inside that window. ACS says the schedule can change.",
  },
  {
    question: "When is the USNCO National Exam in 2027?",
    answer:
      "ACS lists the National Exam as April 16 to 18, 2027. ACS says the schedule can change.",
  },
  {
    question: "Is the 2027 USNCO online?",
    answer:
      "Yes. ACS says that from 2027, Local and National Exam administration moves to a secure online platform with in-person proctoring. The content and standards stay the same. Previous years used a handwritten answer booklet.",
  },
  {
    question: "Can I take the 2027 USNCO at home?",
    answer:
      "No. ACS says the exams are proctored in person by ACS Local Section Coordinators. The Local Exam is an in-person session, not a take-home test.",
  },
  {
    question: "Who do I register with for the USNCO?",
    answer:
      "Register through your ACS local section coordinator. The coordinator runs the Local Exam and nominates students for the National Exam. Confirm this season's rules on the ACS site.",
  },
  {
    question: "What is the Local Exam format?",
    answer:
      "ACS lists the Local Exam as 60 multiple-choice questions in 110 minutes.",
  },
  {
    question: "What is the National Exam format?",
    answer:
      "ACS lists three parts. Part I is 60 multiple-choice questions in 90 minutes. Part II is 8 written questions in 105 minutes. Part III is 2 laboratory practicals in 90 minutes.",
  },
] as const;
