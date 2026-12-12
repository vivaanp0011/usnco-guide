"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import { getPublishedLessons } from "../../content/curriculum";
import { pathNavLabels, studyPathHref } from "@/lib/study-paths";
import { useProgress } from "./ProgressProvider";
import { PathArt } from "./PathArt";

const paths = [
  ["foundations", "Learn to count particles, fill orbitals, and interpret lab measurements."],
  ["local", "Practice the calculations and concept questions on the Local Exam."],
  ["national", "Connect equilibrium, kinetics, and thermodynamics in multistep problems."],
] as const;
const published = getPublishedLessons();

export function StudyPaths() {
  const { progress } = useProgress();
  return (
    <ol className="path-grid">
      {paths.map(([id, text], i) => {
        const lessons = published.filter((l) => l.path === id);
        const done = lessons.filter((l) => progress.completedLessons.includes(l.slug)).length;
        return (
          <li key={id} data-path={id}>
            <Link className="path-tile" href={studyPathHref(id)}>
              <PathArt path={id} />
              <div>
                <span className="tile-label">Path 0{i + 1}</span>
                <h3>{pathNavLabels[id]}</h3>
              </div>
              <p>{text}</p>
              <div className="tile-foot">
                {done ? <CheckCircle2 size={16} /> : <BookOpen size={16} />}
                {done ? done + " of " + lessons.length + " complete" : lessons.length + " lessons"}
                <ArrowUpRight size={19} className="ml-auto" />
              </div>
              {done > 0 && (
                <span
                  aria-hidden
                  className="tile-bar"
                  style={{ width: (100 * done) / lessons.length + "%" }}
                />
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
