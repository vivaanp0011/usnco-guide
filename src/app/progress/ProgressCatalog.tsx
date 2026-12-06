"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { lessons, subjectAreas } from "../../../content/curriculum";
import { pathNavLabels } from "@/lib/study-paths";
import { useProgress } from "@/components/ProgressProvider";

const published = lessons.filter((lesson) => lesson.status === "published");

export function ProgressCatalog() {
  const { progress, toggleLessonComplete } = useProgress();

  const groups = subjectAreas
    .map((area) => ({
      area,
      lessons: published.filter((lesson) => lesson.subjectAreaId === area.id),
    }))
    .filter((group) => group.lessons.length > 0);

  return (
    <section className="mt-14 border-t border-border pt-10" aria-labelledby="progress-lessons">
      <h2 id="progress-lessons" className="section-heading">
        Lesson checklist
      </h2>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        Check off lessons directly here or inside any lesson page.
      </p>

      <div className="mt-8 space-y-10">
        {groups.map(({ area, lessons: areaLessons }) => {
          const doneInArea = areaLessons.filter((l) =>
            progress.completedLessons.includes(l.slug),
          ).length;

          return (
            <section
              key={area.id}
              aria-labelledby={`progress-${area.id}`}
              className="grid gap-4 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <h3 id={`progress-${area.id}`} className="subheading text-foreground">
                  {area.title}
                </h3>
                <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
                  {doneInArea} / {areaLessons.length} read
                </p>
              </div>
              <ul className="divide-y divide-border border-y border-border lg:col-span-8">
                {areaLessons.map((lesson) => {
                  const done = progress.completedLessons.includes(lesson.slug);
                  return (
                    <li
                      key={lesson.slug}
                      className="flex items-center justify-between gap-4 py-3 text-ui"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/lessons/${lesson.slug}`}
                          className="font-medium text-foreground hover:underline underline-offset-4"
                        >
                          {lesson.title}
                        </Link>
                        <span className="ml-2.5 font-mono text-xs text-muted-foreground">
                          {pathNavLabels[lesson.path]}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLessonComplete(lesson.slug)}
                        aria-pressed={done}
                        aria-label={
                          done ? `Unmark ${lesson.title} as read` : `Mark ${lesson.title} as read`
                        }
                        className={
                          done
                            ? "inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-foreground bg-foreground px-2.5 font-mono text-xs text-background"
                            : "inline-flex h-8 shrink-0 items-center rounded-md border border-border px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                        }
                      >
                        {done ? (
                          <>
                            <Check className="size-3" aria-hidden />
                            Read
                          </>
                        ) : (
                          "Mark read"
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
