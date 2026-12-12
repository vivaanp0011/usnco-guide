"use client";

import Link from "next/link";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { getLessonBySlug } from "../../content/curriculum";
import { nextLesson, studySequence } from "@/lib/study-paths";

export function HomeContinue() {
  const { progress } = useProgress();
  const last = getLessonBySlug(progress.lastLessonSlug ?? "");
  const next = nextLesson(progress);
  const resume = last || progress.completedLessons.length ? next : undefined;
  return (
    <>
      <div className="hero-actions">
        <Link
          href={next ? "/lessons/" + (resume?.slug ?? studySequence[0].slug) : "/practice/review"}
          className="action main"
        >
          {!next ? "Review problems" : resume ? "Continue learning" : "Start learning"}{" "}
          <ArrowRight size={18} />
        </Link>
        <Link href="/diagnostic" className="action">
          <ClipboardCheck size={18} />{" "}
          {progress.diagnosticDraft ? "Resume diagnostic" : "Take diagnostic"}
        </Link>
      </div>
      {resume && (
        <p className="mt-4 text-ui-meta text-muted-foreground">
          {resume === last ? "Last opened" : "Up next"} ·{" "}
          <Link href={"/lessons/" + resume.slug} className="link">
            {resume.title}
          </Link>
        </p>
      )}
    </>
  );
}
