import { containsTerms } from "./search-text";
import type { Difficulty, ExamFocus, Problem, ProgressState } from "./types";
import { parseDifficultyParam, problemTitle } from "./problem-display";

export type PracticeFilters = {
  difficulty: "all" | Difficulty;
  exam: "all" | ExamFocus;
  type: "all" | Problem["type"];
  status: "all" | "new" | "attempted" | "correct" | "retry" | "bookmarked";
  ids: string[];
  q: string;
};

function valid<T extends string>(raw: string | null, allowed: T[]): T | "all" {
  return allowed.find((v) => v === raw) ?? "all";
}

export function readFilters(search: string): PracticeFilters {
  const params = new URLSearchParams(search);
  const ids = (params.get("ids") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter((id) => /^[a-z0-9-]{1,60}$/.test(id));
  return {
    difficulty: parseDifficultyParam(params.get("difficulty")),
    exam: valid(params.get("exam"), ["foundations", "local", "national", "both"]),
    type: valid(params.get("type"), ["mc", "numeric"]),
    status: valid(params.get("status"), ["new", "attempted", "correct", "retry", "bookmarked"]),
    ids: Array.from(new Set(ids)).slice(0, 400),
    q: (params.get("q") ?? "").slice(0, 100),
  };
}

export function buildFilterQuery(filters: PracticeFilters) {
  const params = new URLSearchParams();
  for (const key of ["difficulty", "exam", "type", "status"] as const) {
    if (filters[key] !== "all") params.set(key, String(filters[key]));
  }
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.ids.length) params.set("ids", filters.ids.join(","));
  const query = params.toString();
  return query ? "?" + query : "";
}

export function matchesProblem(
  p: Problem,
  filters: PracticeFilters,
  progress: ProgressState,
  keepOpen = false,
) {
  const { difficulty, exam, type, status, ids, q } = filters;
  if (ids.length && !ids.includes(p.id)) return false;
  if (difficulty !== "all" && p.difficulty !== difficulty) return false;
  if (
    exam !== "all" &&
    p.examFocus !== exam &&
    !(p.examFocus === "both" && (exam === "local" || exam === "national"))
  )
    return false;
  if (type !== "all" && p.type !== type) return false;
  if (
    q.trim() &&
    !containsTerms([p.id, problemTitle(p), p.question, p.topic, ...p.topics].join(" "), q)
  )
    return false;
  // Let the student finish reading feedback even if checking an answer changed their status.
  if (keepOpen) return true;
  const attempt = progress.problemAttempts[p.id];
  if (status === "new") return !attempt;
  if (status === "attempted") return !!attempt?.attempts;
  if (status === "correct") return !!attempt?.lastCorrect;
  if (status === "retry") return !!attempt && (!attempt.lastCorrect || !!attempt.solutionViewed);
  if (status === "bookmarked") return progress.bookmarks.includes(p.id);
  return true;
}
