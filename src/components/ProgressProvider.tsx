"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  defaultProgress,
  exportProgressJson,
  importProgressJson,
  loadProgress,
  saveProgress,
} from "@/lib/progress";
import type { ProgressState } from "@/lib/types";

type ProgressContextValue = {
  progress: ProgressState;
  markLessonComplete: (slug: string) => void;
  toggleLessonComplete: (slug: string) => void;
  recordLessonVisit: (slug: string) => void;
  recordProblemAttempt: (id: string, correct: boolean) => void;
  markSolutionViewed: (id: string) => void;
  toggleBookmark: (id: string) => void;
  toggleRevisitTopic: (topic: string) => void;
  setDiagnosticResults: (byTopic: Record<string, { correct: number; total: number }>) => void;
  setQuizResult: (quizId: string, score: number, total: number) => void;
  exportJson: () => string;
  importJson: (json: string) => boolean;
  resetProgress: () => void;
  hydrated: boolean;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(defaultProgress);
  const [hydrated, setHydrated] = useState(false);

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
    if (hydrated) saveProgress(progress);
  }, [progress, hydrated]);

  const recordLessonVisit = useCallback((slug: string) => {
    setProgress((p) => (p.lastLessonSlug === slug ? p : { ...p, lastLessonSlug: slug }));
  }, []);

  const markSolutionViewed = useCallback((id: string) => {
    setProgress((p) => {
      const prev = p.problemAttempts[id];
      if (prev?.solutionViewed) return p;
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

  const recordProblemAttempt = useCallback((id: string, correct: boolean) => {
    setProgress((p) => {
      const prev = p.problemAttempts[id];
      return {
        ...p,
        problemAttempts: {
          ...p.problemAttempts,
          [id]: {
            attempts: (prev?.attempts ?? 0) + 1,
            lastCorrect: correct,
            lastAt: new Date().toISOString(),
            solutionViewed: prev?.solutionViewed ?? false,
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

  const setDiagnosticResults = useCallback(
    (byTopic: Record<string, { correct: number; total: number }>) => {
      setProgress((p) => ({
        ...p,
        diagnosticResults: { takenAt: new Date().toISOString(), byTopic },
      }));
    },
    [],
  );

  const setQuizResult = useCallback((quizId: string, score: number, total: number) => {
    setProgress((p) => ({
      ...p,
      quizResults: {
        ...p.quizResults,
        [quizId]: { score, total, takenAt: new Date().toISOString() },
      },
    }));
  }, []);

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
      setDiagnosticResults,
      setQuizResult,
      exportJson,
      importJson,
      resetProgress,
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
      setDiagnosticResults,
      setQuizResult,
      exportJson,
      importJson,
      resetProgress,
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