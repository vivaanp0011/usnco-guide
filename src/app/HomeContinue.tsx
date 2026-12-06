"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { lessons } from "../../content/curriculum";
import { diagnosticQuestions } from "../../content/problems/diagnostic";

export function HomeContinue() {
  const { progress, hydrated } = useProgress();
  if (!hydrated) return null;

  const meta = progress.lastLessonSlug
    ? lessons.find((l) => l.slug === progress.lastLessonSlug && l.status === "published")
    : undefined;

  const draft = progress.diagnosticDraft;
  const draftAnswered = draft
    ? new Set([
        ...Object.entries(draft.answers)
          .filter(([, v]) => v.trim().length > 0)
          .map(([k]) => k),
        ...draft.skipped,
      ]).size
    : 0;
  const hasDraft = Boolean(draft && (draft.index > 0 || draftAnswered > 0));

  if (!meta && !hasDraft) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-ui-meta text-muted-foreground">
      {hasDraft && (
        <p>
          Unfinished diagnostic:{" "}
          <Link href="/diagnostic" className="link inline-flex items-center gap-1">
            Resume ({draftAnswered}/{diagnosticQuestions.length} done)
            <ArrowRight className="size-3" aria-hidden />
          </Link>
        </p>
      )}
      {meta && (
        <p>
          Continue reading:{" "}
          <Link href={`/lessons/${meta.slug}`} className="link inline-flex items-center gap-1">
            {meta.title}
            <ArrowRight className="size-3" aria-hidden />
          </Link>
        </p>
      )}
    </div>
  );
}