"use client";

import { useEffect } from "react";
import { Check, Circle } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";

export function LessonActions({ slug, record = false }: { slug: string; record?: boolean }) {
  const { progress, toggleLessonComplete, recordLessonVisit, hydrated } = useProgress();

  useEffect(() => {
    if (hydrated && record) recordLessonVisit(slug);
  }, [hydrated, record, slug, recordLessonVisit]);

  const done = progress.completedLessons.includes(slug);
  return (
    <button
      type="button"
      onClick={() => toggleLessonComplete(slug)}
      aria-pressed={done}
      className={done ? "action done" : "action"}
    >
      {done ? <Check size={17} /> : <Circle size={16} />}
      {done ? "Lesson complete" : "Mark as complete"}
    </button>
  );
}
