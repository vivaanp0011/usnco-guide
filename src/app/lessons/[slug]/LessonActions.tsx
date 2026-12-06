"use client";

import { useEffect } from "react";
import { Check, Circle } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { cn } from "@/lib/utils";

export function LessonActions({ slug }: { slug: string }) {
  const { progress, toggleLessonComplete, recordLessonVisit } = useProgress();

  useEffect(() => {
    recordLessonVisit(slug);
  }, [slug, recordLessonVisit]);

  const done = progress.completedLessons.includes(slug);

  return (
    <button
      type="button"
      onClick={() => toggleLessonComplete(slug)}
      aria-pressed={done}
      className={cn(
        "mt-6 inline-flex h-9 items-center gap-2 rounded-md border px-3.5 text-sm transition-colors duration-150",
        done
          ? "border-foreground bg-foreground text-background"
          : "border-border text-foreground hover:border-foreground",
      )}
    >
      {done ? (
        <>
          <Check className="size-3.5" aria-hidden />
          Marked as read
        </>
      ) : (
        <>
          <Circle className="size-3.5 text-muted-foreground" aria-hidden />
          Mark as read
        </>
      )}
    </button>
  );
}