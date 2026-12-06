"use client";

import Link from "next/link";
import { lessons, pathLabels, subjectAreas, units } from "../../../content/curriculum";
import { useProgress } from "@/components/ProgressProvider";
import type { PathId } from "@/lib/types";

const paths: PathId[] = ["foundations", "local", "national"];

export function CurriculumClient() {
  const { progress } = useProgress();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-foreground">Curriculum</h1>
      <p className="mt-3 text-zinc-300">
        Lessons are grouped into study paths created by this guide. Prerequisites, difficulty
        (1–5), and estimated study time help you choose what to read next. Lessons marked{" "}
        <span className="rounded border border-input px-1 text-xs uppercase">Planned</span>{" "}
        are not yet published—there is no lesson page until content is ready.
      </p>

      {paths.map((path) => (
        <section key={path} className="mt-10">
          <h2 className="text-xl font-semibold text-foreground">{pathLabels[path]}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Subject areas covered on this path toward the{" "}
            {path === "foundations"
              ? "basics"
              : path === "local"
                ? "Local Exam"
                : "National Exam"}
            .
          </p>
          <div className="mt-4 space-y-6">
            {units
              .filter((u) => u.path === path)
              .map((unit) => {
                const area = subjectAreas.find((s) => s.id === unit.subjectAreaId);
                return (
                  <div
                    key={unit.id}
                    id={unit.id}
                    className="scroll-mt-24 rounded-md border border-border p-4"
                  >
                    <h3 className="font-semibold text-foreground">{unit.title}</h3>
                    <p className="text-xs text-muted-foreground">{area?.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{unit.description}</p>
                    <ul className="mt-3 space-y-2">
                      {unit.lessonSlugs.map((slug) => {
                        const lesson = lessons.find((l) => l.slug === slug);
                        if (!lesson) return null;
                        const done = progress.completedLessons.includes(slug);
                        const prereqTitles = lesson.prerequisiteSlugs
                          .map((p) => lessons.find((l) => l.slug === p)?.title ?? p)
                          .join(", ");
                        return (
                          <li
                            key={slug}
                            className="flex flex-col gap-1 border-t border-border pt-2 first:border-0 first:pt-0 sm:flex-row sm:items-start sm:justify-between"
                          >
                            <div>
                              {lesson.status === "published" ? (
                                <Link
                                  href={`/lessons/${slug}`}
                                  className="font-medium text-sky-300 hover:underline"
                                >
                                  {lesson.title}
                                </Link>
                              ) : (
                                <span className="font-medium text-muted-foreground">
                                  {lesson.title}{" "}
                                  <span className="ml-1 rounded border border-input px-1 text-[10px] uppercase">
                                    Planned
                                  </span>
                                </span>
                              )}
                              <p className="text-xs text-muted-foreground">
                                Difficulty {lesson.difficulty}/5 · ~{lesson.estimatedMinutes} min
                                {prereqTitles ? ` · Prerequisites: ${prereqTitles}` : ""}
                              </p>
                            </div>
                            {lesson.status === "published" && (
                              <span className="text-xs text-muted-foreground">
                                {done ? "Completed" : "Not completed"}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}