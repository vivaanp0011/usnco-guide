import { getPublishedLessons, lessons, subjectAreas, units } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { problemTitle } from "./problem-display";

export interface SearchResult {
  id: string;
  type: "lesson" | "problem" | "unit";
  title: string;
  href: string;
  snippet: string;
}

function problemHref(problem: { id: string; topic: string }): string {
  if (problem.id.startsWith("diag-")) return "/diagnostic";
  if (problem.id.startsWith("eq-quiz-")) return "/quiz/equilibrium";
  return `/practice/${problem.topic}#${problem.id}`;
}

export function searchContent(query: string, limit = 30): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const exactIdMatches: SearchResult[] = [];
  const results: SearchResult[] = [];

  for (const problem of allProblems) {
    const idLower = problem.id.toLowerCase();
    if (idLower === q || idLower.startsWith(q)) {
      const displayTitle = problemTitle(problem);
      exactIdMatches.push({
        id: `problem-${problem.id}`,
        type: "problem",
        title: displayTitle,
        href: problemHref(problem),
        snippet: `${problem.id} · ${problem.topic}`,
      });
    }
  }

  for (const lesson of getPublishedLessons()) {
    const area = subjectAreas.find((s) => s.id === lesson.subjectAreaId);
    const hay = `${lesson.title} ${lesson.slug} ${lesson.subjectAreaId} ${area?.title ?? ""}`.toLowerCase();
    if (hay.includes(q)) {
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

  const seenProblemIds = new Set(exactIdMatches.map((r) => r.id));
  for (const problem of allProblems) {
    const resultId = `problem-${problem.id}`;
    if (seenProblemIds.has(resultId)) continue;
    const displayTitle = problemTitle(problem);
    const hay = `${problem.id} ${displayTitle} ${problem.topic} ${problem.question} ${problem.topics.join(" ")}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: resultId,
        type: "problem",
        title: displayTitle,
        href: problemHref(problem),
        snippet: `${problem.id} · ${problem.topic}`,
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

  return [...exactIdMatches, ...results].slice(0, limit);
}