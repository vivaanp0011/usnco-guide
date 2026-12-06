import type { ProgressState } from "./types";

const STORAGE_KEY = "usnco-guide-progress-v1";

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
    const parsed = JSON.parse(raw) as ProgressState;
    if (parsed.version !== 1) return { ...defaultProgress };
    return {
      ...defaultProgress,
      ...parsed,
      completedLessons: parsed.completedLessons ?? [],
      problemAttempts: parsed.problemAttempts ?? {},
      bookmarks: parsed.bookmarks ?? [],
      revisitTopics: parsed.revisitTopics ?? [],
    };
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
  try {
    const parsed = JSON.parse(json) as ProgressState;
    if (parsed.version !== 1) return null;
    return {
      ...defaultProgress,
      ...parsed,
    };
  } catch {
    return null;
  }
}