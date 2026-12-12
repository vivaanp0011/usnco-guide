"use client";

import Link from "next/link";
import { Check, ChevronRight, Clock3, SlidersHorizontal } from "lucide-react";
import { modelNames, objectives } from "../../content/learning";
import { lessonPracticeIds } from "../../content/lesson-practice";
import { difficultyLabel } from "@/lib/labels";
import { pathNavLabels } from "@/lib/study-paths";
import type { LessonMeta } from "@/lib/types";
import { useProgress } from "./ProgressProvider";

export function LessonList({
  rows,
  numberedFrom,
  showPath = false,
}: {
  rows: LessonMeta[];
  numberedFrom?: number;
  showPath?: boolean;
}) {
  const { progress } = useProgress();
  return (
    <ul className="lesson-list">
      {rows.map((l, i) => {
        const done = progress.completedLessons.includes(l.slug);
        const model = modelNames[l.slug];
        const href = "/lessons/" + l.slug;
        const count = lessonPracticeIds[l.slug].length;
        return (
          <li key={l.slug} data-path={l.path}>
            <div className={"lesson-number" + (done ? " done" : "")} aria-hidden>
              {done ? (
                <Check size={17} />
              ) : numberedFrom !== undefined ? (
                String(numberedFrom + i).padStart(2, "0")
              ) : null}
            </div>
            <div>
              <h3>
                <Link href={href}>
                  {l.title}
                  {done && <span className="sr-only"> (completed)</span>}
                </Link>
              </h3>
              <p>{objectives[l.slug]}</p>
              <div className="list-meta">
                {showPath && <span className="path-tag">{pathNavLabels[l.path]}</span>}
                <span>{difficultyLabel(l.difficulty)}</span>
                <span title="Estimated study time including practice">
                  <Clock3 size={14} /> {l.estimatedMinutes} min
                </span>
                <Link href={href + "#practice"}>{count} problems</Link>
                {model && (
                  <Link href={href + "#model"}>
                    <SlidersHorizontal size={14} /> {model}
                  </Link>
                )}
              </div>
            </div>
            <ChevronRight size={18} aria-hidden />
          </li>
        );
      })}
    </ul>
  );
}

export function ListNav({
  label,
  links,
}: {
  label: string;
  links: { id: string; name: string; count: number }[];
}) {
  return (
    <nav aria-label={label} className="list-nav no-print">
      <p className="eyebrow">{label}</p>
      {links.map((link) => (
        <a href={"#" + link.id} key={link.id}>
          {link.name}
          <span>{link.count}</span>
        </a>
      ))}
    </nav>
  );
}
