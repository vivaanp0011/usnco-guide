"use client";

import Link from "next/link";
import { useProgress } from "@/components/ProgressProvider";
import { difficultyTitle } from "@/lib/labels";
import type { PathId, Difficulty } from "@/lib/types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LessonRow = {
  slug: string;
  title: string;
  status: "published" | "planned";
  estimatedMinutes: number;
  difficulty: number;
};

type UnitRow = {
  id: string;
  title: string;
  description: string;
  lessons: LessonRow[];
};

export function StudyPathClient({
  title,
  description,
  startSlug,
  startTitle,
  groups,
}: {
  path: PathId;
  title: string;
  description: string;
  startSlug?: string;
  startTitle?: string;
  groups: { subjectId: string; subjectTitle: string; units: UnitRow[] }[];
}) {
  const { progress } = useProgress();
  const completed = progress.completedLessons;
  const publishedOnPath = groups.flatMap((g) =>
    g.units.flatMap((u) => u.lessons.filter((l) => l.status === "published")),
  );
  const doneCount = publishedOnPath.filter((l) => completed.includes(l.slug)).length;
  const lastSlug = progress.lastLessonSlug;
  const lastOnPath =
    lastSlug && publishedOnPath.some((l) => l.slug === lastSlug) ? lastSlug : null;
  const lastLesson = lastOnPath
    ? publishedOnPath.find((l) => l.slug === lastOnPath)
    : null;

  return (
    <div className="space-y-10">
      <header className="border-b border-border pb-8">
        <p className="text-ui-meta text-muted-foreground">Study path</p>
        <h1 className="page-title mt-1">{title}</h1>
        <p className="mt-3 max-w-3xl text-prose text-muted-foreground">{description}</p>
        <div className="mt-6 flex max-w-full flex-col items-start gap-2 sm:flex-row sm:flex-wrap">
          {startSlug && startTitle && (
            <div className="max-w-full">
              <Link
                href={`/lessons/${startSlug}`}
                className={cn(buttonVariants(), "inline-flex max-w-full whitespace-normal text-left")}
              >
                Start here
              </Link>
              <p className="mt-1 max-w-prose text-ui-meta text-muted-foreground">
                Recommended:{" "}
                <Link href={`/lessons/${startSlug}`} className="link">
                  {startTitle}
                </Link>
              </p>
            </div>
          )}
          {lastLesson && lastLesson.slug !== startSlug && (
            <Link
              href={`/lessons/${lastLesson.slug}`}
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Continue: {lastLesson.title}
            </Link>
          )}
        </div>
        <p className="mt-4 text-ui-meta text-muted-foreground">
          Reading progress on this path: {doneCount} of {publishedOnPath.length} lessons marked as
          read
          {lastLesson ? (
            <>
              {" "}
              · Last visited:{" "}
              <Link href={`/lessons/${lastLesson.slug}`} className="link">
                {lastLesson.title}
              </Link>
            </>
          ) : null}
        </p>
      </header>

      {groups.map((group) => (
        <section key={group.subjectId} id={group.subjectId} className="scroll-mt-28">
          <h2 className="section-heading">{group.subjectTitle}</h2>
          <div className="mt-4 space-y-8">
            {group.units.map((unit) => (
              <UnitBlock key={unit.id} unit={unit} completed={completed} />
            ))}
          </div>
        </section>
      ))}

      <p className="text-ui-meta">
        <Link href="/curriculum" className="link">
          View full curriculum table
        </Link>
      </p>
    </div>
  );
}

function UnitBlock({
  unit,
  completed,
}: {
  unit: UnitRow;
  completed: string[];
}) {
  const published = unit.lessons.filter((l) => l.status === "published");
  if (published.length === 0) return null;

  return (
    <div className="border-b border-border pb-6 last:border-0">
      <h3 className="subheading">{unit.title}</h3>
      {unit.description ? (
        <p className="mt-1 text-ui text-muted-foreground">{unit.description}</p>
      ) : null}
      <ol className="mt-3 divide-y divide-border">
        {unit.lessons.map((lesson) => {
          if (lesson.status !== "published") return null;
          const read = completed.includes(lesson.slug);
          return (
            <li
              key={lesson.slug}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between"
            >
              <div>
                <Link href={`/lessons/${lesson.slug}`} className="link text-ui font-medium">
                  {lesson.title}
                </Link>
                <p className="text-ui-meta text-muted-foreground">
                  {difficultyTitle(lesson.difficulty as Difficulty)} · ~
                  {lesson.estimatedMinutes} min
                </p>
              </div>
              <span className="text-ui-meta text-muted-foreground">
                {read ? "Marked as read" : "Not read yet"}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}