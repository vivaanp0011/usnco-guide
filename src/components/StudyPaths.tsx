"use client";

import Link from "next/link";
import { getPublishedLessons } from "../../content/curriculum";
import { pathNavLabels, studyPathHref } from "@/lib/study-paths";
import { useProgress } from "./ProgressProvider";
import { pathSubject, SubjectArt } from "./SubjectArt";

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
      {paths.map(([id, text]) => {
        const lessons = published.filter((l) => l.path === id);
        const done = lessons.filter((l) => progress.completedLessons.includes(l.slug)).length;
        return (
          <li key={id}>
            <Link className="path-tile" href={studyPathHref(id)}>
              <SubjectArt
                id={pathSubject[id]}
                sizes="(max-width: 700px) 92vw, 380px"
              />
              <h3>{pathNavLabels[id]}</h3>
              <p>{text}</p>
              <span className="tile-foot">
                {done ? done + " of " + lessons.length + " complete" : lessons.length + " lessons"}
              </span>
              {done > 0 && (
                <span aria-hidden className="meter">
                  <span style={{ width: (100 * done) / lessons.length + "%" }} />
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
