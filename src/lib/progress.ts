import { writtenIndex, writtenPartCount, responseLimit } from "../../content/written-index";
import type { DiagnosticDraft, ProgressState } from "./types";

const STORAGE_KEY = "usnco-guide-progress-v1";
export const MAX_IMPORT_CHARS = 500_000;
const MAX_LIST = 400;
const ID_RE = /^(?!(?:__proto__|constructor|prototype)$)[a-zA-Z0-9_-]{1,80}$/;

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of value) {
    if (typeof item === "string" && ID_RE.test(item) && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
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
    const attempts =
      typeof row.attempts === "number" && Number.isFinite(row.attempts) && row.attempts >= 0
        ? Math.min(Math.floor(row.attempts), 10_000)
        : 0;
    out[id] = {
      attempts,
      lastCorrect: row.lastCorrect === true,
      lastAt: typeof row.lastAt === "string" ? row.lastAt.slice(0, 40) : new Date(0).toISOString(),
      solutionViewed: row.solutionViewed === true,
      ...(row.streak !== undefined && {
        streak: Math.min(finiteCount(row.streak), 5),
      }),
    };
    n += 1;
    if (n >= MAX_LIST) break;
  }
  return out;
}

function finiteCount(n: unknown): number {
  if (typeof n === "number" && Number.isFinite(n) && n >= 0) {
    return Math.min(Math.floor(n), 10_000);
  }
  if (typeof n === "string" && /^\d+$/.test(n.trim())) {
    return Math.min(parseInt(n, 10), 10_000);
  }
  return 0;
}

function sanitizeAnswers(answersRaw: unknown): Record<string, string> | undefined {
  if (!answersRaw || typeof answersRaw !== "object" || Array.isArray(answersRaw)) return undefined;
  const answers: Record<string, string> = {};
  let n = 0;
  for (const [id, val] of Object.entries(answersRaw)) {
    if (!ID_RE.test(id) || typeof val !== "string") continue;
    answers[id] = val.slice(0, 200);
    if (++n >= 40) break;
  }
  return answers;
}

function sanitizeDiagnosticDraft(value: unknown): DiagnosticDraft | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const row = value as Record<string, unknown>;
  const answers = sanitizeAnswers(row.answers) ?? {};
  const skipped = stringList(row.skipped).slice(0, 40);
  const index = finiteCount(row.index);
  if (index === 0 && Object.keys(answers).length === 0 && skipped.length === 0) {
    return undefined;
  }
  return {
    index,
    answers,
    skipped,
    updatedAt:
      typeof row.updatedAt === "string" ? row.updatedAt.slice(0, 40) : new Date(0).toISOString(),
  };
}

function sanitizeDiagnostic(value: unknown): ProgressState["diagnosticResults"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const row = value as Record<string, unknown>;
  const byTopicRaw = row.byTopic;
  if (!byTopicRaw || typeof byTopicRaw !== "object" || Array.isArray(byTopicRaw)) return undefined;
  const byTopic: Record<string, { correct: number; total: number; skipped?: number }> = {};
  let n = 0;
  for (const [topic, stats] of Object.entries(byTopicRaw as Record<string, unknown>)) {
    if (!ID_RE.test(topic) || !stats || typeof stats !== "object") continue;
    const s = stats as Record<string, unknown>;
    const total = finiteCount(s.total);
    const correct = Math.min(finiteCount(s.correct), total);
    const skipped =
      s.skipped !== undefined
        ? Math.min(finiteCount(s.skipped), Math.max(0, total - correct))
        : undefined;
    byTopic[topic] = skipped !== undefined ? { correct, total, skipped } : { correct, total };
    n += 1;
    if (n >= 40) break;
  }
  return {
    takenAt: typeof row.takenAt === "string" ? row.takenAt.slice(0, 40) : new Date(0).toISOString(),
    byTopic,
    answers: sanitizeAnswers(row.answers),
  };
}

function sanitizeQuizzes(value: unknown): ProgressState["quizResults"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const out: NonNullable<ProgressState["quizResults"]> = {};
  let n = 0;
  for (const [id, stats] of Object.entries(value as Record<string, unknown>)) {
    if (!ID_RE.test(id) || !stats || typeof stats !== "object") continue;
    const s = stats as Record<string, unknown>;
    const total = finiteCount(s.total);
    const score = Math.min(finiteCount(s.score), total);
    out[id] = {
      score,
      total,
      answers: sanitizeAnswers(s.answers),
      takenAt: typeof s.takenAt === "string" ? s.takenAt.slice(0, 40) : new Date(0).toISOString(),
    };
    n += 1;
    if (n >= 40) break;
  }
  return out;
}

function sanitizeQuizDrafts(value: unknown): ProgressState["quizDrafts"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const out: NonNullable<ProgressState["quizDrafts"]> = {};
  let n = 0;
  for (const [id, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!ID_RE.test(id)) continue;
    const draft = sanitizeDiagnosticDraft(raw);
    if (draft) {
      out[id] = draft;
      n += 1;
    }
    if (n >= 20) break;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function sanitizeSheets(value: unknown): ProgressState["examSheets"] {
  if (!value || typeof value !== "object") return undefined;
  const valid: NonNullable<ProgressState["examSheets"]> = {};
  for (const id of ["local", "previous", "national"] as const) {
    const row = (value as Record<string, unknown>)[id];
    if (!row || typeof row !== "object") continue;
    const { answers, flagged, startedAt, timed, finishedAt } = row as Record<string, unknown>;
    if (
      typeof answers !== "string" ||
      !/^[-ABCD]{60}$/.test(answers) ||
      typeof startedAt !== "number" ||
      !Number.isSafeInteger(startedAt) ||
      startedAt < 0
    )
      continue;
    valid[id] = {
      answers,
      flagged: Array.isArray(flagged)
        ? [...new Set<number>(flagged.filter((n) => Number.isInteger(n) && n >= 1 && n <= 60))]
        : [],
      timed: timed === true,
      startedAt,
      finishedAt:
        typeof finishedAt === "number" &&
        Number.isSafeInteger(finishedAt) &&
        finishedAt >= startedAt
          ? finishedAt
          : undefined,
    };
  }
  return Object.keys(valid).length ? valid : undefined;
}

function sanitizeWritten(value: unknown): ProgressState["written"] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const saved: NonNullable<ProgressState["written"]> = {};
  for (const { slug } of writtenIndex) {
    const parts = (value as Record<string, unknown>)[slug];
    if (!Array.isArray(parts)) continue;
    saved[slug] = parts.slice(0, writtenPartCount).map((row) => ({
      response: typeof row?.response === "string" ? row.response.slice(0, responseLimit) : "",
      credit:
        Array.isArray(row?.credit) &&
        row.credit.length === 2 &&
        row.credit.every((v: unknown) => typeof v === "boolean")
          ? [row.credit[0], row.credit[1]]
          : undefined,
    }));
  }
  return Object.keys(saved).length ? saved : undefined;
}

function sanitizeReview(value: unknown): ProgressState["lastReview"] {
  if (!Array.isArray(value) || !value.length || value.length > 5) return undefined;
  if (
    !value.every(
      (item) =>
        item &&
        typeof item.id === "string" &&
        ID_RE.test(item.id) &&
        ["correct", "incorrect", "assisted", "skipped"].includes(item.outcome),
    )
  )
    return undefined;
  return value.map(({ id, outcome }) => ({ id, outcome }));
}

function sanitizeProgress(parsed: unknown): ProgressState | null {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const row = parsed as Record<string, unknown>;
  if (row.version !== 1) return null;
  const last =
    typeof row.lastLessonSlug === "string" && ID_RE.test(row.lastLessonSlug)
      ? row.lastLessonSlug
      : undefined;
  return {
    version: 1,
    completedLessons: stringList(row.completedLessons),
    lastLessonSlug: last,
    problemAttempts: sanitizeAttempts(row.problemAttempts),
    bookmarks: stringList(row.bookmarks),
    revisitTopics: stringList(row.revisitTopics),
    examSheets: sanitizeSheets(row.examSheets),
    lastReview: sanitizeReview(row.lastReview),
    written: sanitizeWritten(row.written),
    diagnosticDraft: sanitizeDiagnosticDraft(row.diagnosticDraft),
    diagnosticResults: sanitizeDiagnostic(row.diagnosticResults),
    quizDrafts: sanitizeQuizDrafts(row.quizDrafts),
    quizResults: sanitizeQuizzes(row.quizResults),
  };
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

export function saveProgress(state: ProgressState): boolean {
  if (typeof window === "undefined") return true;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function importProgressJson(json: string): ProgressState | null {
  if (json.length > MAX_IMPORT_CHARS) return null;
  try {
    const parsed = JSON.parse(json);
    if (
      !Array.isArray(parsed?.completedLessons) ||
      !Array.isArray(parsed?.bookmarks) ||
      !parsed?.problemAttempts ||
      typeof parsed.problemAttempts !== "object" ||
      Array.isArray(parsed.problemAttempts)
    )
      return null;
    return sanitizeProgress(parsed);
  } catch {
    return null;
  }
}
