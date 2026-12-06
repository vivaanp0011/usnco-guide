import { lessons, subjectAreas, units } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { getPublishedLessons } from "../../content/curriculum";
import { problemTitle } from "./problem-display";

export interface SearchResult {
  id: string;
  type: "lesson" | "problem" | "unit";
  title: string;
  href: string;
  snippet: string;
}

export function searchContent(query: string, limit = 30): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const results: SearchResult[] = [];

  for (const lesson of getPublishedLessons()) {
    const hay = `${lesson.title} ${lesson.slug} ${lesson.subjectAreaId}`.toLowerCase();
    if (hay.includes(q)) {
      const area = subjectAreas.find((s) => s.id === lesson.subjectAreaId);
      results.push({
        id: `lesson-${lesson.slug}`,
        type: "lesson",
        title: lesson.title,
        href: `/lessons/${lesson.slug}`,
        snippet: area?.title ?? lesson.subjectAreaId,
      });
    }
  }

  for (const unit of units) {
    const hay = `${unit.title} ${unit.description}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `unit-${unit.id}`,
        type: "unit",
        title: unit.title,
        href: `/curriculum#${unit.id}`,
        snippet: unit.description,
      });
    }
  }

  for (const problem of allProblems) {
    const displayTitle = problemTitle(problem);
    const hay = `${displayTitle} ${problem.topic} ${problem.question} ${problem.topics.join(" ")}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `problem-${problem.id}`,
        type: "problem",
        title: displayTitle,
        href:
          problem.id.startsWith("diag-")
            ? "/diagnostic"
            : problem.id.startsWith("eq-quiz-")
              ? "/quiz/equilibrium"
              : `/practice/${problem.topic}#${problem.id}`,
        snippet: problem.topic,
      });
    }
  }

  for (const lesson of lessons.filter((l) => l.status === "planned")) {
    const hay = `${lesson.title} planned`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `planned-${lesson.slug}`,
        type: "unit",
        title: `${lesson.title} (Planned)`,
        href: `/curriculum`,
        snippet: "Lesson not yet published",
      });
    }
  }

  return results.slice(0, limit);
}