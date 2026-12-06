"use client";

import Link from "next/link";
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
    <div>
      <h1 className="page-title">Curriculum by subject</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        All lessons by path and subject. Path overviews show study order and progress.
      </p>

      {paths.map((path) => {
        const groups = getSubjectGroupsForPath(path);
        return (
          <section key={path} id={path} className="mt-8 scroll-mt-28 border-b border-border pb-6">
            <h2 className="section-heading">
              <Link href={studyPathHref(path)} className="link">
                {pathNavLabels[path]}
              </Link>
            </h2>
            {groups.map((group) => {
              const unitsWithLessons = group.units.filter((unit) =>
                unit.lessonSlugs.some(
                  (slug) => lessons.find((l) => l.slug === slug)?.status === "published",
                ),
              );
              const multipleUnits = unitsWithLessons.length > 1;
              return (
                <div key={group.subjectId} id={group.subjectId} className="mt-4 scroll-mt-28">
                  <h3 className="text-lg font-semibold">
                    <Link href={`${studyPathHref(path)}#${group.subjectId}`} className="link">
                      {group.subjectTitle}
                    </Link>
                  </h3>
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
              );
            })}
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
    <div className="mt-1">
      {showUnit ? (
        <p className="text-ui-meta font-medium text-muted-foreground">{unitTitle}</p>
      ) : null}
      <ul className="divide-y divide-border">
        {published.map((lesson) => {
          if (!lesson) return null;
          const done = completed.includes(lesson.slug);
          return (
            <li
              key={lesson.slug}
              className="flex flex-col gap-0.5 py-2 sm:flex-row sm:justify-between"
            >
              <div>
                <Link href={`/lessons/${lesson.slug}`} className="link text-ui font-medium">
                  {lesson.title}
                </Link>
                <p className="mt-0.5">
                  <LessonMetaLine difficulty={lesson.difficulty} minutes={lesson.estimatedMinutes} />
                </p>
              </div>
              {done ? (
                <span className="text-ui-meta text-muted-foreground">Read</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}