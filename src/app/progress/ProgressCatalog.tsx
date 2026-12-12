"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { subjectAreas } from "../../../content/curriculum";
import { pathNavLabels, studySequence } from "@/lib/study-paths";
import { useProgress } from "@/components/ProgressProvider";
import { subjectShortLabel } from "@/lib/labels";

export function ProgressCatalog() {
  const { progress, toggleLessonComplete } = useProgress();
  return (
    <section aria-labelledby="progress-lessons">
      <h2 id="progress-lessons" className="section-heading">
        Lesson checklist
      </h2>
      <p className="text-ui text-muted-foreground mt-2 mb-5">
        Open a subject to mark individual lessons complete.
      </p>
      <div className="checklist">
        {subjectAreas.map((area) => {
          const lessons = studySequence.filter((l) => l.subjectAreaId === area.id);
          const count = lessons.filter((l) => progress.completedLessons.includes(l.slug)).length;
          return (
            <details key={area.id} id={"progress-" + area.id}>
              <summary>
                <span>{subjectShortLabel(area.id)}</span>
                <progress aria-label={area.title} max={lessons.length} value={count} />
                <small>
                  {count} / {lessons.length}
                </small>
                <ChevronDown size={17} />
              </summary>
              <ul>
                {lessons.map((l) => (
                  <li key={l.slug} data-path={l.path}>
                    <input
                      type="checkbox"
                      checked={progress.completedLessons.includes(l.slug)}
                      onChange={() => toggleLessonComplete(l.slug)}
                      aria-label={"Completed " + l.title}
                    />
                    <Link href={"/lessons/" + l.slug}>{l.title}</Link>
                    <span className="path-tag">{pathNavLabels[l.path]}</span>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </section>
  );
}
