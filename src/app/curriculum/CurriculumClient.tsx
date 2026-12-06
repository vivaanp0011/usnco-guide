"use client";

import Link from "next/link";
import { lessons } from "../../../content/curriculum";
import { useProgress } from "@/components/ProgressProvider";
import type { PathId } from "@/lib/types";
import {
  getSubjectGroupsForPath,
  pathNavLabels,
  studyPathHref,
} from "@/lib/study-paths";
import { difficultyTitle } from "@/lib/labels";

const paths: PathId[] = ["foundations", "local", "national"];

export function CurriculumClient() {
  const { progress } = useProgress();

  return (
    <div>
      <h1 className="page-title">Curriculum</h1>
      <p className="mt-3 max-w-2xl text-ui text-muted-foreground">
        All lessons grouped by study path and subject. Use a path overview for recommended order and
        progress, or open any lesson directly.
      </p>

      {paths.map((path) => {
        const groups = getSubjectGroupsForPath(path);
        return (
          <section key={path} id={path} className="mt-12 scroll-mt-28">
            <h2 className="section-heading">
              <Link href={studyPathHref(path)} className="link">
                {pathNavLabels[path]}
              </Link>
            </h2>
            {groups.map((group) => (
              <div key={group.subjectId}>
                <h3 id={group.subjectId} className="subheading mt-8 scroll-mt-28">
                  <Link href={`${studyPathHref(path)}#${group.subjectId}`} className="link">
                    {group.subjectTitle}
                  </Link>
                </h3>
                <div className="mt-3 space-y-6">
                  {group.units.map((unit) => (
                    <div key={unit.id} className="border-b border-border pb-4">
                      <h4 className="font-medium text-foreground">{unit.title}</h4>
                      <p className="mt-1 text-ui-meta text-muted-foreground">{unit.description}</p>
                      <ul className="mt-3 divide-y divide-border">
                        {unit.lessonSlugs.map((slug) => {
                          const lesson = lessons.find((l) => l.slug === slug);
                          if (!lesson) return null;
                          const done = progress.completedLessons.includes(slug);
                          return (
                            <li
                              key={slug}
                              className="flex flex-col gap-1 py-2 sm:flex-row sm:justify-between"
                            >
                              <div>
                                {lesson.status === "published" ? (
                                  <Link href={`/lessons/${slug}`} className="link text-ui font-medium">
                                    {lesson.title}
                                  </Link>
                                ) : (
                                  <span className="text-ui font-medium text-muted-foreground">
                                    {lesson.title}{" "}
                                    <span className="text-ui-meta uppercase">(planned)</span>
                                  </span>
                                )}
                                <p className="text-ui-meta text-muted-foreground">
                                  {difficultyTitle(lesson.difficulty)} · ~{lesson.estimatedMinutes}{" "}
                                  min
                                </p>
                              </div>
                              {lesson.status === "published" && (
                                <span className="text-ui-meta text-muted-foreground">
                                  {done ? "Marked as read" : "Not read yet"}
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}