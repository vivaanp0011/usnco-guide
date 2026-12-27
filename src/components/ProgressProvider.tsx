"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  defaultProgress,
  exportProgressJson,
  importProgressJson,
  loadProgress,
  saveProgress,
} from "@/lib/progress";
import { nextStreak } from "@/lib/review";
import { writtenPartCount, type WrittenSlug } from "../../content/written-index";
import type {
  DiagnosticDraft,
  ExamId,
  ExamSheet,
  ProgressState,
  WrittenAttempt,
} from "@/lib/types";

type ProgressContextValue = {
  progress: ProgressState;
  markLessonComplete: (slug: string) => void;
  toggleLessonComplete: (slug: string) => void;
  recordLessonVisit: (slug: string) => void;
  recordProblemAttempt: (id: string, correct: boolean, assisted?: boolean) => void;
  markSolutionViewed: (id: string) => void;
  toggleBookmark: (id: string) => void;
  toggleRevisitTopic: (topic: string) => void;
  saveSheet: (id: ExamId, sheet: ExamSheet) => void;
  setWrittenPart: (slug: WrittenSlug, index: number, part: WrittenAttempt) => void;
  saveReview: (items: NonNullable<ProgressState["lastReview"]>) => void;
  setDiagnosticDraft: (draft: DiagnosticDraft | undefined) => void;
  setDiagnosticResults: (
    byTopic: Record<string, { correct: number; total: number; skipped?: number }>,
    answers: Record<string, string>,
  ) => void;
  setQuizDraft: (quizId: string, draft: DiagnosticDraft | undefined) => void;
  setQuizResult: (
    quizId: string,
    score: number,
    total: number,
    answers: Record<string, string>,
  ) => void;
  exportJson: () => string;
  importJson: (json: string) => boolean;
  resetProgress: () => void;
  storageError: boolean;
  dismissStorageError: () => void;
  hydrated: boolean;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(defaultProgress);
  const [hydrated, setHydrated] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);

    function onStorage(e: StorageEvent) {
      if (e.key === "usnco-guide-progress-v1") {
        setProgress(loadProgress());
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const saved = saveProgress(progress);
    if (!saved) setStorageError(true);
  }, [progress, hydrated]);

  const dismissStorageError = useCallback(() => setStorageError(false), []);

  const recordLessonVisit = useCallback((slug: string) => {
    setProgress((p) => (p.lastLessonSlug === slug ? p : { ...p, lastLessonSlug: slug }));
  }, []);

  const markSolutionViewed = useCallback((id: string) => {
    setProgress((p) => {
      const prev = p.problemAttempts[id];
      if (prev?.solutionViewed || prev?.lastCorrect) return p;
      return {
        ...p,
        problemAttempts: {
          ...p.problemAttempts,
          [id]: {
            attempts: prev?.attempts ?? 0,
            lastCorrect: prev?.lastCorrect ?? false,
            lastAt: prev?.lastAt ?? new Date().toISOString(),
            solutionViewed: true,
          },
        },
      };
    });
  }, []);

  const markLessonComplete = useCallback((slug: string) => {
    setProgress((p) =>
      p.completedLessons.includes(slug)
        ? p
        : { ...p, completedLessons: [...p.completedLessons, slug] },
    );
  }, []);

  const toggleLessonComplete = useCallback((slug: string) => {
    setProgress((p) =>
      p.completedLessons.includes(slug)
        ? { ...p, completedLessons: p.completedLessons.filter((s) => s !== slug) }
        : { ...p, completedLessons: [...p.completedLessons, slug] },
    );
  }, []);

  const recordProblemAttempt = useCallback((id: string, correct: boolean, assisted = false) => {
    const now = new Date();
    setProgress((p) => {
      const prev = p.problemAttempts[id];
      return {
        ...p,
        problemAttempts: {
          ...p.problemAttempts,
          [id]: {
            attempts: (prev?.attempts ?? 0) + 1,
            lastCorrect: correct,
            lastAt: now.toISOString(),
            solutionViewed: assisted,
            streak: nextStreak(prev, correct, assisted, now),
          },
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setProgress((p) =>
      p.bookmarks.includes(id)
        ? { ...p, bookmarks: p.bookmarks.filter((b) => b !== id) }
        : { ...p, bookmarks: [...p.bookmarks, id] },
    );
  }, []);

  const toggleRevisitTopic = useCallback((topic: string) => {
    setProgress((p) =>
      p.revisitTopics.includes(topic)
        ? { ...p, revisitTopics: p.revisitTopics.filter((t) => t !== topic) }
        : { ...p, revisitTopics: [...p.revisitTopics, topic] },
    );
  }, []);

  const saveSheet = useCallback((id: ExamId, sheet: ExamSheet) => {
    setProgress((p) => ({ ...p, examSheets: { ...p.examSheets, [id]: sheet } }));
  }, []);

  const setWrittenPart = useCallback((slug: WrittenSlug, index: number, part: WrittenAttempt) => {
    setProgress((p) => {
      const current = p.written?.[slug];
      const parts = Array.from({ length: writtenPartCount }, (_, i) =>
        i === index ? part : (current?.[i] ?? { response: "" }),
      );
      return { ...p, written: { ...p.written, [slug]: parts } };
    });
  }, []);

  const saveReview = useCallback((lastReview: NonNullable<ProgressState["lastReview"]>) => {
    setProgress((p) => ({ ...p, lastReview }));
  }, []);

  const setDiagnosticDraft = useCallback((draft: DiagnosticDraft | undefined) => {
    setProgress((p) => ({
      ...p,
      diagnosticDraft: draft,
    }));
  }, []);

  const setDiagnosticResults = useCallback(
    (
      byTopic: Record<string, { correct: number; total: number; skipped?: number }>,
      answers: Record<string, string>,
    ) => {
      setProgress((p) => ({
        ...p,
        diagnosticDraft: undefined,
        diagnosticResults: { takenAt: new Date().toISOString(), byTopic, answers },
      }));
    },
    [],
  );

  const setQuizDraft = useCallback((quizId: string, draft: DiagnosticDraft | undefined) => {
    setProgress((p) => {
      const nextDrafts = { ...(p.quizDrafts ?? {}) };
      if (draft) {
        nextDrafts[quizId] = draft;
      } else {
        delete nextDrafts[quizId];
      }
      return {
        ...p,
        quizDrafts: Object.keys(nextDrafts).length > 0 ? nextDrafts : undefined,
      };
    });
  }, []);

  const setQuizResult = useCallback(
    (quizId: string, score: number, total: number, answers: Record<string, string>) => {
      setProgress((p) => {
        const nextDrafts = { ...(p.quizDrafts ?? {}) };
        delete nextDrafts[quizId];
        return {
          ...p,
          quizDrafts: Object.keys(nextDrafts).length > 0 ? nextDrafts : undefined,
          quizResults: {
            ...p.quizResults,
            [quizId]: {
              score: Math.min(score, total),
              total,
              answers,
              takenAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [],
  );

  const exportJson = useCallback(() => exportProgressJson(progress), [progress]);

  const importJson = useCallback((json: string) => {
    const parsed = importProgressJson(json);
    if (!parsed) return false;
    setProgress(parsed);
    return true;
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({ ...defaultProgress });
  }, []);

  const value = useMemo(
    () => ({
      progress,
      markLessonComplete,
      toggleLessonComplete,
      recordLessonVisit,
      recordProblemAttempt,
      markSolutionViewed,
      toggleBookmark,
      toggleRevisitTopic,
      saveSheet,
      setWrittenPart,
      saveReview,
      setDiagnosticDraft,
      setDiagnosticResults,
      setQuizDraft,
      setQuizResult,
      exportJson,
      importJson,
      resetProgress,
      storageError,
      dismissStorageError,
      hydrated,
    }),
    [
      progress,
      markLessonComplete,
      toggleLessonComplete,
      recordLessonVisit,
      recordProblemAttempt,
      markSolutionViewed,
      toggleBookmark,
      toggleRevisitTopic,
      saveSheet,
      setWrittenPart,
      saveReview,
      setDiagnosticDraft,
      setDiagnosticResults,
      setQuizDraft,
      setQuizResult,
      exportJson,
      importJson,
      resetProgress,
      storageError,
      dismissStorageError,
      hydrated,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
