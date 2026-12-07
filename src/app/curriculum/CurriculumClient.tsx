"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { lessons } from "../../../content/curriculum";
import { useProgress } from "@/components/ProgressProvider";
import { LessonMetaLine } from "@/components/LessonMetaLine";
import type { LessonMeta, PathId } from "@/lib/types";
import {
  getSubjectGroupsForPath,
  pathNavLabels,
  studyPathHref,
} from "@/lib/study-paths";

const paths: PathId[] = ["foundations", "local", "national"];

export function CurriculumClient() {
  const { progress } = useProgress();

  return (
    <div className="space-y-16">
      <header className="border-b border-border pb-8">
        <h1 className="page-title">Curriculum</h1>
        <p className="mt-4 max-w-2xl text-prose text-muted-foreground">
          Complete index of published lessons organized by study path and unit. Prefer browsing by
          chemistry subject instead? See{" "}
          <Link href="/lessons" className="link">
            all lessons by subject
          </Link>
          .
        </p>
        <nav aria-label="Jump to study path" className="mt-6 flex flex-wrap gap-2.5 text-sm">
          {paths.map((p) => (
            <a
              key={p}
              href={`#${p}`}
              className="rounded-md border border-input px-3.5 py-1.5 text-foreground transition-colors duration-150 hover:border-foreground"
            >
              {pathNavLabels[p]}
            </a>
          ))}
        </nav>
      </header>

      {paths.map((path, pathIdx) => {
        const groups = getSubjectGroupsForPath(path);
        return (
          <section key={path} id={path} className="scroll-mt-24 space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-foreground/25 pb-3">
              <h2 className="section-heading">
                <span className="mr-3 font-mono text-xs tabular-nums text-muted-foreground">
                  0{pathIdx + 1}
                </span>
                <Link href={studyPathHref(path)} className="hover:underline underline-offset-4">
                  {pathNavLabels[path]}
                </Link>
              </h2>
              <Link href={studyPathHref(path)} className="link text-ui-meta">
                Path overview
              </Link>
            </div>

            <div className="space-y-10">
              {groups.map((group) => {
                const unitsWithLessons = group.units.filter((unit) =>
                  unit.lessonSlugs.some(
                    (slug) => lessons.find((l) => l.slug === slug)?.status === "published",
                  ),
                );
                const multipleUnits = unitsWithLessons.length > 1;
                return (
                  <div
                    key={group.subjectId}
                    id={group.subjectId}
                    className="grid scroll-mt-24 gap-4 lg:grid-cols-12 lg:gap-8"
                  >
                    <h3 className="subheading text-foreground lg:col-span-4">
                      <Link
                        href={`${studyPathHref(path)}#${group.subjectId}`}
                        className="hover:underline underline-offset-4"
                      >
                        {group.subjectTitle}
                      </Link>
                    </h3>
                    <div className="border-t border-border lg:col-span-8">
                      {unitsWithLessons.map((unit) => {
                        const published = unit.lessonSlugs
                          .map((slug) => lessons.find((l) => l.slug === slug))
                          .filter((l): l is LessonMeta => l?.status === "published");
                        const showUnit = multipleUnits && published.length > 1;
                        return (
                          <RunUnit
                            key={unit.id}
                            showUnit={showUnit}
                            unitTitle={unit.title}
                            published={published}
                            completed={progress.completedLessons}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function RunUnit({
  showUnit,
  unitTitle,
  published,
  completed,
}: {
  showUnit: boolean;
  unitTitle: string;
  published: (typeof lessons)[number][];
  completed: string[];
}) {
  return (
    <div>
      {showUnit ? (
        <p className="border-b border-border py-2 font-mono text-xs text-muted-foreground">
          {unitTitle}
        </p>
      ) : null}
      <ul className="divide-y divide-border border-b border-border">
        {published.map((lesson) => {
          if (!lesson) return null;
          const done = completed.includes(lesson.slug);
          return (
            <li
              key={lesson.slug}
              className="flex items-baseline justify-between gap-4 py-3"
            >
              <div className="min-w-0">
                <Link
                  href={`/lessons/${lesson.slug}`}
                  className="text-ui font-medium text-foreground hover:underline underline-offset-4"
                >
                  {lesson.title}
                </Link>
                <p className="mt-0.5">
                  <LessonMetaLine difficulty={lesson.difficulty} minutes={lesson.estimatedMinutes} />
                </p>
              </div>
              {done ? (
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground">
                  <Check className="size-3.5" aria-hidden />
                  Read
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}