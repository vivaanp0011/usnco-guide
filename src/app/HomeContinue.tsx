"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { lessons } from "../../content/curriculum";

export function HomeContinue() {
  const { progress, hydrated } = useProgress();
  if (!hydrated || !progress.lastLessonSlug) return null;
  const meta = lessons.find((l) => l.slug === progress.lastLessonSlug);
  if (!meta || meta.status !== "published") return null;

  return (
    <p className="mt-6 text-ui-meta text-muted-foreground">
      Continue reading:{" "}
      <Link href={`/lessons/${meta.slug}`} className="link inline-flex items-center gap-1">
        {meta.title}
        <ArrowRight className="size-3" aria-hidden />
      </Link>
    </p>
  );
}