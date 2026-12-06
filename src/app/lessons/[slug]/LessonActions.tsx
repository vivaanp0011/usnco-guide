"use client";

import { useProgress } from "@/components/ProgressProvider";

export function LessonActions({ slug }: { slug: string }) {
  const { progress, toggleLessonComplete } = useProgress();
  const done = progress.completedLessons.includes(slug);

  return (
    <button
      type="button"
      onClick={() => toggleLessonComplete(slug)}
      className="mt-4 rounded border border-input px-3 py-1.5 text-sm hover:bg-muted"
    >
      {done ? "Mark as not completed" : "Mark lesson complete"}
    </button>
  );
}