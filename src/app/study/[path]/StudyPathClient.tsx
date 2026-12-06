"use client";

import Link from "next/link";
import { useProgress } from "@/components/ProgressProvider";
import { LessonMetaLine } from "@/components/LessonMetaLine";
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
  links = [],
}: {
  path: PathId;
  title: string;
  description: string;
  startSlug?: string;
  startTitle?: string;
  groups: { subjectId: string; subjectTitle: string; units: UnitRow[] }[];
  links?: { href: string; label: string }[];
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
    <div className="space-y-6">
      <header className="border-b border-border pb-6">
        <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/" className="link">
                Home
              </Link>
            </li>
            <li aria-hidden>·</li>
            <li>
              <Link href="/study" className="link">
                Study paths
              </Link>
            </li>
            <li aria-hidden>·</li>
            <li>{title}</li>
          </ol>
        </nav>
        <h1 className="page-title mt-3">{title}</h1>
        <p className="mt-2 max-w-3xl text-prose text-muted-foreground">{description}</p>
        {links.length > 0 ? (
          <p className="mt-3 text-ui">
            {links.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? " · " : null}
                <Link href={link.href} className="link">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        ) : null}
        <div className="mt-4 flex max-w-full flex-col items-start gap-2 sm:flex-row sm:flex-wrap">
          {startSlug && startTitle && (
            <div className="max-w-full">
              <Link
                href={`/lessons/${startSlug}`}
                className={cn(buttonVariants(), "inline-flex max-w-full whitespace-normal text-left")}
              >
                Start here
              </Link>
              <p className="mt-1 max-w-prose text-ui-meta text-muted-foreground">
                First lesson in this list:{" "}
                <Link href={`/lessons/${startSlug}`} className="link">
                  {startTitle}
                </Link>
                . Skip ahead if you are revisiting a topic.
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
        <p className="mt-3 text-ui-meta text-muted-foreground">
          {doneCount} of {publishedOnPath.length} lessons marked as read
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
        <SubjectSection key={group.subjectId} group={group} completed={completed} />
      ))}

      <p className="text-ui-meta">
        <Link href="/curriculum" className="link">
          View full curriculum table
        </Link>
      </p>
    </div>
  );
}

function SubjectSection({
  group,
  completed,
}: {
  group: { subjectId: string; subjectTitle: string; units: UnitRow[] };
  completed: string[];
}) {
  const unitsWithLessons = group.units
    .map((unit) => ({
      unit,
      published: unit.lessons.filter((l) => l.status === "published"),
    }))
    .filter((x) => x.published.length > 0);

  if (unitsWithLessons.length === 0) return null;

  const multipleUnits = unitsWithLessons.length > 1;

  return (
    <section id={group.subjectId} className="scroll-mt-28 border-b border-border pb-4 last:border-0">
      <h2 className="text-lg font-semibold text-foreground">{group.subjectTitle}</h2>
      <ul className="mt-1 divide-y divide-border">
        {unitsWithLessons.map(({ unit, published }) => {
          const showUnitLabel = multipleUnits && published.length > 1;
          return (
            <li key={unit.id} className="py-0">
              {showUnitLabel ? (
                <p className="pt-2 text-ui-meta font-medium text-muted-foreground">{unit.title}</p>
              ) : null}
              {!showUnitLabel && multipleUnits && published.length === 1 ? (
                <p className="sr-only">{unit.title}</p>
              ) : null}
              <ul className={showUnitLabel ? "mt-0" : ""}>
                {published.map((lesson) => (
                  <LessonListItem key={lesson.slug} lesson={lesson} completed={completed} />
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LessonListItem({
  lesson,
  completed,
}: {
  lesson: LessonRow;
  completed: string[];
}) {
  const read = completed.includes(lesson.slug);
  return (
    <li className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between">
      <div>
        <Link href={`/lessons/${lesson.slug}`} className="link text-ui font-medium">
          {lesson.title}
        </Link>
        <p className="mt-0.5">
          <LessonMetaLine
            difficulty={lesson.difficulty as Difficulty}
            minutes={lesson.estimatedMinutes}
          />
        </p>
      </div>
      {read ? (
        <span className="shrink-0 text-ui-meta text-muted-foreground sm:pl-4">Read</span>
      ) : null}
    </li>
  );
}