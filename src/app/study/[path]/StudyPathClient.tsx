"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { LessonMetaLine } from "@/components/LessonMetaLine";
import type { PathId, Difficulty } from "@/lib/types";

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
  const percent =
    publishedOnPath.length > 0 ? Math.round((doneCount / publishedOnPath.length) * 100) : 0;
  const lastSlug = progress.lastLessonSlug;
  const lastOnPath =
    lastSlug && publishedOnPath.some((l) => l.slug === lastSlug) ? lastSlug : null;
  const lastLesson = lastOnPath
    ? publishedOnPath.find((l) => l.slug === lastOnPath)
    : null;

  return (
    <div className="space-y-12">
      <header className="border-b border-border pb-10">
        <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="link">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/study" className="link">
                Study paths
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>{title}</li>
          </ol>
        </nav>

        <h1 className="page-title mt-4">{title}</h1>
        <p className="mt-4 max-w-2xl text-prose text-muted-foreground">{description}</p>

        {links.length > 0 ? (
          <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ui-meta text-muted-foreground">
            {links.map((link, index) => (
              <span key={link.href} className="inline-flex items-center gap-2.5">
                {index > 0 ? <span aria-hidden>·</span> : null}
                <Link href={link.href} className="link">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {startSlug && startTitle && (
            <Link
              href={`/lessons/${startSlug}`}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-sm bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85"
            >
              Start here: {startTitle}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
          {lastLesson && lastLesson.slug !== startSlug && (
            <Link
              href={`/lessons/${lastLesson.slug}`}
              className="inline-flex h-11 items-center whitespace-nowrap rounded-sm border border-border px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground"
            >
              Continue: {lastLesson.title}
            </Link>
          )}
        </div>

        <div className="mt-7 max-w-md space-y-2">
          <div className="flex items-baseline justify-between gap-4 text-ui-meta text-muted-foreground">
            <span className="font-mono tabular-nums">
              {doneCount} / {publishedOnPath.length} read ({percent}%)
            </span>
            {lastLesson ? (
              <span className="truncate">
                Last:{" "}
                <Link href={`/lessons/${lastLesson.slug}`} className="link">
                  {lastLesson.title}
                </Link>
              </span>
            ) : null}
          </div>
          <div
            className="h-1 w-full bg-border"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${title} completion`}
          >
            <div className="h-full bg-foreground transition-all duration-200" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </header>

      <div className="space-y-12">
        {groups.map((group) => (
          <SubjectSection key={group.subjectId} group={group} completed={completed} />
        ))}
      </div>

      <p className="border-t border-border pt-6 text-ui-meta">
        <Link href="/curriculum" className="link">
          View full curriculum index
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
    <section
      id={group.subjectId}
      className="grid scroll-mt-24 gap-4 lg:grid-cols-12 lg:gap-8"
    >
      <div className="lg:col-span-4">
        <h2 className="section-heading text-foreground">{group.subjectTitle}</h2>
      </div>
      <div className="border-t border-border lg:col-span-8">
        {unitsWithLessons.map(({ unit, published }) => {
          const showUnitLabel = multipleUnits && published.length > 1;
          return (
            <div key={unit.id}>
              {showUnitLabel ? (
                <p className="border-b border-border py-2.5 font-mono text-xs text-muted-foreground">
                  {unit.title}
                </p>
              ) : null}
              <ul className="divide-y divide-border border-b border-border">
                {published.map((lesson) => (
                  <LessonListItem key={lesson.slug} lesson={lesson} completed={completed} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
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
    <li>
      <Link
        href={`/lessons/${lesson.slug}`}
        className="group flex flex-col gap-1 py-4 transition-colors duration-150 hover:bg-muted/40 sm:flex-row sm:items-baseline sm:justify-between sm:px-2"
      >
        <div>
          <p className="text-ui font-medium text-foreground group-hover:underline underline-offset-4">
            {lesson.title}
          </p>
          <p className="mt-0.5">
            <LessonMetaLine
              difficulty={lesson.difficulty as Difficulty}
              minutes={lesson.estimatedMinutes}
            />
          </p>
        </div>
        {read ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-foreground sm:pl-4">
            <Check className="size-3.5" aria-hidden />
            Read
          </span>
        ) : (
          <span className="hidden shrink-0 items-center gap-1 text-xs text-muted-foreground group-hover:text-foreground sm:inline-flex sm:pl-4">
            Open
            <ArrowRight className="size-3" aria-hidden />
          </span>
        )}
      </Link>
    </li>
  );
}