import type { ProgressState } from "./types";

const STORAGE_KEY = "usnco-guide-progress-v1";
const MAX_IMPORT_CHARS = 200_000;
const MAX_LIST = 400;
const ID_RE = /^[a-zA-Z0-9_-]{1,80}$/;

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  for (const item of value) {
    if (typeof item === "string" && ID_RE.test(item)) out.push(item);
    if (out.length >= MAX_LIST) break;
  }
  return out;
}

function sanitizeAttempts(value: unknown): ProgressState["problemAttempts"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: ProgressState["problemAttempts"] = {};
  let n = 0;
  for (const [id, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!ID_RE.test(id) || !raw || typeof raw !== "object") continue;
    const row = raw as Record<string, unknown>;
    const attempts = typeof row.attempts === "number" && row.attempts >= 0 ? Math.min(row.attempts, 10_000) : 0;
    out[id] = {
      attempts,
      lastCorrect: row.lastCorrect === true,
      lastAt: typeof row.lastAt === "string" ? row.lastAt.slice(0, 40) : new Date(0).toISOString(),
      solutionViewed: row.solutionViewed === true,
    };
    n += 1;
    if (n >= MAX_LIST) break;
  }
  return out;
}

function sanitizeProgress(parsed: unknown): ProgressState | null {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const row = parsed as Record<string, unknown>;
  if (row.version !== 1) return null;
  const last = typeof row.lastLessonSlug === "string" && ID_RE.test(row.lastLessonSlug)
    ? row.lastLessonSlug
    : undefined;
  return {
    version: 1,
    completedLessons: stringList(row.completedLessons),
    lastLessonSlug: last,
    problemAttempts: sanitizeAttempts(row.problemAttempts),
    bookmarks: stringList(row.bookmarks),
    revisitTopics: stringList(row.revisitTopics),
    diagnosticResults: sanitizeDiagnostic(row.diagnosticResults),
    quizResults: sanitizeQuizzes(row.quizResults),
  };
}

function finiteCount(n: unknown): number {
  return typeof n === "number" && Number.isFinite(n) && n >= 0 ? Math.min(n, 10_000) : 0;
}

function sanitizeDiagnostic(value: unknown): ProgressState["diagnosticResults"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const row = value as Record<string, unknown>;
  const byTopicRaw = row.byTopic;
  if (!byTopicRaw || typeof byTopicRaw !== "object" || Array.isArray(byTopicRaw)) return undefined;
  const byTopic: Record<string, { correct: number; total: number }> = {};
  let n = 0;
  for (const [topic, stats] of Object.entries(byTopicRaw as Record<string, unknown>)) {
    if (!ID_RE.test(topic) || !stats || typeof stats !== "object") continue;
    const s = stats as Record<string, unknown>;
    byTopic[topic] = { correct: finiteCount(s.correct), total: finiteCount(s.total) };
    n += 1;
    if (n >= 40) break;
  }
  return {
    takenAt: typeof row.takenAt === "string" ? row.takenAt.slice(0, 40) : new Date(0).toISOString(),
    byTopic,
  };
}

function sanitizeQuizzes(value: unknown): ProgressState["quizResults"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const out: NonNullable<ProgressState["quizResults"]> = {};
  let n = 0;
  for (const [id, stats] of Object.entries(value as Record<string, unknown>)) {
    if (!ID_RE.test(id) || !stats || typeof stats !== "object") continue;
    const s = stats as Record<string, unknown>;
    out[id] = {
      score: finiteCount(s.score),
      total: finiteCount(s.total),
      takenAt: typeof s.takenAt === "string" ? s.takenAt.slice(0, 40) : new Date(0).toISOString(),
    };
    n += 1;
    if (n >= 40) break;
  }
  return out;
}

export const defaultProgress: ProgressState = {
  version: 1,
  completedLessons: [],
  problemAttempts: {},
  bookmarks: [],
  revisitTopics: [],
};

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    const parsed = JSON.parse(raw) as unknown;
    return sanitizeProgress(parsed) ?? { ...defaultProgress };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function importProgressJson(json: string): ProgressState | null {
  if (json.length > MAX_IMPORT_CHARS) return null;
  try {
    return sanitizeProgress(JSON.parse(json) as unknown);
  } catch {
    return null;
  }
}