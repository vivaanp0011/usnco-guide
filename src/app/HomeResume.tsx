"use client";

import Link from "next/link";
import { useProgress } from "@/components/ProgressProvider";
import { lessons } from "../../content/curriculum";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeResume() {
  const { progress, hydrated } = useProgress();
  if (!hydrated || !progress.lastLessonSlug) return null;
  const meta = lessons.find((l) => l.slug === progress.lastLessonSlug);
  if (!meta || meta.status !== "published") return null;

  return (
    <p className="text-sm text-muted-foreground">
      Last lesson:{" "}
      <Link
        href={`/lessons/${meta.slug}`}
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "ml-1 inline-flex")}
      >
        Resume: {meta.title}
      </Link>
    </p>
  );
}