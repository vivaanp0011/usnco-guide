import { examCycle2027 } from "./resources";

export const usnco2027Path = "/usnco-2027";
export const usnco2027Title = "USNCO 2027 dates, registration and exam format";
export const usnco2027Description =
  "The USNCO Local Exam runs February 27 to March 2, 2027. The National Exam runs April 16–18. Find the ACS registration portal and your local coordinator.";

export const usnco2027Faqs = [
  {
    question: "When are the 2027 exams?",
    answer:
      "ACS lists the Local Exam window as " +
      examCycle2027.localWindow +
      " and the National Exam window as " +
      examCycle2027.nationalWindow +
      ". Your section will confirm the exact time and place.",
  },
  {
    question: "Who registers a student?",
    answer:
      "A parent or guardian completes the student registration through the ACS USNCO Registration Platform. Ask the local coordinator about section deadlines and arrangements.",
  },
  {
    question: "Can I take the 2027 USNCO from home?",
    answer:
      "ACS is moving the Local and National exams to a secure online system. You attend an in-person proctored session. Confirm equipment and calculator instructions with your coordinator.",
  },
  {
    question: "How do I qualify for the National Exam?",
    answer:
      "Your local section nominates students based on the local competition. The number of places varies by section. ACS limits National Exam participation to two students per school.",
  },
  {
    question: "Are earlier papers still useful?",
    answer:
      "Yes. ACS says the content and standards carry over to the online format. Use released papers to practice chemistry and pacing. Follow current instructions for the test interface.",
  },
] as const;
