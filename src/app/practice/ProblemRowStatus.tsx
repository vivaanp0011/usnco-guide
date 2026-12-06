"use client";

import { BookmarkCheck, Check, Eye } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";

export function ProblemRowStatus({ problemId }: { problemId: string }) {
  const { progress, hydrated } = useProgress();
  if (!hydrated) return null;

  const attempt = progress.problemAttempts[problemId];
  const bookmarked = progress.bookmarks.includes(problemId);

  const hasAttempt = Boolean(attempt && attempt.attempts > 0);
  const solved = Boolean(attempt?.lastCorrect);
  const solutionViewed = Boolean(attempt?.solutionViewed);

  if (!hasAttempt && !solutionViewed && !bookmarked) {
    return null;
  }

  return (
    <span className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xs">
      {solved && !solutionViewed ? (
        <span className="inline-flex items-center gap-1 rounded-sm border border-foreground bg-foreground px-1.5 py-0.5 text-background">
          <Check className="size-3" aria-hidden />
          Solved
        </span>
      ) : null}

      {solved && solutionViewed ? (
        <span className="inline-flex items-center gap-1 rounded-sm border border-input px-1.5 py-0.5 text-foreground">
          <Check className="size-3" aria-hidden />
          Solved with help
        </span>
      ) : null}

      {!solved && hasAttempt ? (
        <span className="inline-flex items-center rounded-sm border border-dashed border-input px-1.5 py-0.5 text-muted-foreground">
          Attempted ({attempt?.attempts})
        </span>
      ) : null}

      {!solved && solutionViewed ? (
        <span className="inline-flex items-center gap-1 rounded-sm border border-border px-1.5 py-0.5 text-muted-foreground">
          <Eye className="size-3" aria-hidden />
          Solution viewed
        </span>
      ) : null}

      {bookmarked ? (
        <span className="inline-flex items-center gap-1 rounded-sm border border-input px-1.5 py-0.5 text-foreground">
          <BookmarkCheck className="size-3" aria-hidden />
          Saved
        </span>
      ) : null}
    </span>
  );
}
