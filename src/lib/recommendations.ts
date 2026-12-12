import { getLessonBySlug } from "../../content/curriculum";
import type { LessonMeta, Problem } from "./types";
import { gradeProblem } from "./grading";

export const quizId = "equilibrium-mastery";
const lessonById: Record<string, string> = {
  "diag-stoich-1": "mole-map",
  "diag-stoich-2": "solutions-conc",
  "diag-atomic-1": "periodic-trends",
  "diag-bond-1": "lewis-vsepr",
  "diag-states-1": "ideal-gas",
  "diag-thermo-1": "enthalpy-hess",
  "diag-kinetics-1": "rate-laws",
  "diag-eq-1": "dynamic-equilibrium",
  "diag-eq-2": "reaction-quotient",
  "diag-acid-1": "ph-neutralization",
  "diag-redox-1": "redox-balancing",
  "diag-org-1": "functional-groups",
  "diag-descriptive-1": "qualitative-cations",
  "eq-quiz-1": "dynamic-equilibrium",
  "eq-quiz-2": "reaction-quotient",
  "eq-quiz-3": "manipulating-k",
  "eq-quiz-4": "ice-tables",
  "eq-quiz-5": "le-chatelier",
  "eq-quiz-6": "le-chatelier",
  "eq-quiz-7": "kc-and-kp",
  "eq-quiz-8": "approximation-checks",
};

export function scoreQuestions(questions: Problem[], answers: Record<string, string>) {
  const byTopic: Record<string, { correct: number; total: number; skipped: number }> = {};
  const rows = questions.map((problem, i) => {
    const answer = answers[problem.id]?.trim() ?? "";
    const correct = !!answer && gradeProblem(problem, answer).correct;
    const topic = problem.topic;
    const stats = (byTopic[topic] ??= { correct: 0, total: 0, skipped: 0 });
    stats.total++;
    if (correct) stats.correct++;
    if (!answer) stats.skipped++;
    return {
      problem,
      answer,
      correct,
      lesson: getLessonBySlug(lessonById[problem.id]),
      number: i + 1,
    };
  });
  const score = rows.filter((r) => r.correct).length;
  const skipped = rows.filter((r) => !r.answer).length;
  return { byTopic, rows, score, skipped };
}

export function nextSteps(rows: ReturnType<typeof scoreQuestions>["rows"], completed: string[]) {
  const steps = new Map<string, { lesson: LessonMeta; reason: string }>();
  const missed = rows.filter((row) => !row.correct);
  for (const { lesson, answer, number } of missed) {
    if (!lesson) continue;
    for (const slug of lesson.prerequisiteSlugs) {
      if (steps.has(slug) || completed.includes(slug)) continue;
      const prerequisite = getLessonBySlug(slug);
      if (prerequisite && !rows.some((row) => row.correct && row.lesson?.slug === slug)) {
        steps.set(slug, { lesson: prerequisite, reason: "Before Q" + number });
      }
    }
    if (!steps.has(lesson.slug))
      steps.set(lesson.slug, { lesson, reason: (answer ? "Missed Q" : "Skipped Q") + number });
  }
  return Array.from(steps.values()).slice(0, 3);
}
