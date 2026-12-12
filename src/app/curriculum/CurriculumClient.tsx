"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { units } from "../../../content/curriculum";
import { useProgress } from "@/components/ProgressProvider";
import { LessonList, ListNav } from "@/components/LessonList";
import { pathNavLabels, studySequence } from "@/lib/study-paths";
import type { PathId } from "@/lib/types";

const paths = Object.keys(pathNavLabels) as PathId[];

export function CurriculumClient() {
  const { progress } = useProgress();
  return (
    <>
      <header className="page-intro">
        <p className="eyebrow">Course outline</p>
        <h1 className="page-title">Full curriculum</h1>
        <p>
          Follow the lessons from top to bottom, or jump to a unit. Check marks reflect the lessons
          you’ve completed on this device. You can also{" "}
          <Link href="/lessons" className="link">
            search by subject
          </Link>
          .
        </p>
      </header>
      <div className="directory">
        <ListNav
          label="Study paths"
          links={paths.map((id) => ({
            id,
            name: pathNavLabels[id],
            count: studySequence.filter((l) => l.path === id).length,
          }))}
        />
        <div className="chapter-list">
          {paths.map((path) => {
            const rows = studySequence.filter((l) => l.path === path);
            const done = rows.filter((l) => progress.completedLessons.includes(l.slug)).length;
            return (
              <section key={path} id={path} data-path={path}>
                <div className="group-heading">
                  <h2 className="section-heading">{pathNavLabels[path]}</h2>
                  <Link href={"/study/" + path} className="more">
                    Path overview <ArrowRight size={15} />
                  </Link>
                </div>
                <progress
                  aria-label={pathNavLabels[path] + " progress"}
                  max={rows.length}
                  value={done}
                />
                {units
                  .filter((u) => u.path === path)
                  .map((u) => {
                    const items = rows.filter((l) => l.unitId === u.id);
                    if (!items.length) return null;
                    return (
                      <div key={u.id} id={u.id} className="mt-7">
                        <p className="eyebrow mb-2">{u.title}</p>
                        <LessonList
                          rows={items}
                          numberedFrom={studySequence.indexOf(items[0]) + 1}
                        />
                      </div>
                    );
                  })}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
