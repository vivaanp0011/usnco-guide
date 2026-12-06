"use client";

import Link from "next/link";
import { useProgress } from "@/components/ProgressProvider";
import { lessons } from "../../content/curriculum";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeContinue() {
  const { progress, hydrated } = useProgress();
  if (!hydrated || !progress.lastLessonSlug) return null;
  const meta = lessons.find((l) => l.slug === progress.lastLessonSlug);
  if (!meta || meta.status !== "published") return null;

  return (
    <Link
      href={`/lessons/${meta.slug}`}
      className={cn(buttonVariants({ variant: "outline" }), "inline-flex w-fit")}
    >
      Continue studying: {meta.title}
    </Link>
  );
}