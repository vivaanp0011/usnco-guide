"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { LessonList, ListNav } from "@/components/LessonList";
import { PathArt } from "@/components/PathArt";
import { useProgress } from "@/components/ProgressProvider";
import {
  pathDescriptions,
  pathNavLabels,
  studySequence,
  getSubjectGroupsForPath,
} from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import type { PathId } from "@/lib/types";

const localReview = [
  "coordination-chemistry",
  "gibbs-spontaneity",
  "rate-laws",
  "dynamic-equilibrium",
  "reaction-quotient",
  "le-chatelier",
  "weak-acids",
  "acid-base-titrations",
  "solubility-ksp",
  "nernst",
];

export function StudyPathClient({ path }: { path: PathId }) {
  const { progress } = useProgress();
  const lessons = studySequence.filter((l) => l.path === path);
  const groups = getSubjectGroupsForPath(path).map((g) => ({
    id: g.subjectId,
    title: subjectShortLabel(g.subjectId),
    rows: lessons.filter((l) => l.subjectAreaId === g.subjectId),
  }));
  const done = lessons.filter((l) => progress.completedLessons.includes(l.slug)).length;
  const pct = Math.round((done * 100) / lessons.length);
  const last = lessons.find((l) => l.slug === progress.lastLessonSlug);
  const next =
    last && !progress.completedLessons.includes(last.slug)
      ? last
      : lessons.find((l) => !progress.completedLessons.includes(l.slug));
  const index = Object.keys(pathNavLabels).indexOf(path) + 1;
  const links = groups.map((g) => ({ id: g.id, name: g.title, count: g.rows.length }));
  if (path === "local")
    links.push({ id: "cross-topic", name: "Cross-topic review", count: localReview.length });
  return (
    <>
      <Link className="more mb-5" href="/study">
        <ArrowLeft size={15} />
        Study paths
      </Link>
      <header className="path-hero" data-path={path}>
        <PathArt path={path} />
        <p className="tile-label">
          Path 0{index} · {lessons.length} lessons
        </p>
        <h1 className="page-title">{pathNavLabels[path]}</h1>
        <p className="text-prose">{pathDescriptions[path]}</p>
        <div className="flex flex-wrap gap-5 items-center mt-5">
          {next ? (
            <Link className="action main" href={"/lessons/" + next.slug}>
              {last || done ? "Continue" : "Start path"} <ArrowRight size={17} />
            </Link>
          ) : (
            <Link className="action" href="/practice/review">
              <CheckCircle2 size={17} /> Path complete · Review
            </Link>
          )}
          <div className="path-meter">
            <span>
              {done} of {lessons.length} complete
            </span>
            <span>{pct}%</span>
            <progress aria-label="Path progress" max={lessons.length} value={done} />
          </div>
        </div>
      </header>
      <div className="directory">
        <ListNav label="On this path" links={links} />
        <div className="chapter-list">
          {groups.map((g) => (
            <section key={g.id} id={g.id}>
              <div className="group-heading">
                <h2 className="section-heading">{g.title}</h2>
                <Link href={"/practice/" + g.id} className="more">
                  Practice<span className="sr-only">{g.title}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
              <LessonList rows={g.rows} numberedFrom={lessons.indexOf(g.rows[0]) + 1} />
            </section>
          ))}
          {path === "local" && (
            <section id="cross-topic">
              <h2 className="section-heading">Cross-topic review</h2>
              <p className="mt-2 mb-5 text-muted-foreground">
                Before a timed Local paper, check these skills too. They count toward the National
                path. Use each lesson’s prerequisites if you need a step back.
              </p>
              <LessonList rows={studySequence.filter((l) => localReview.includes(l.slug))} />
            </section>
          )}
          <div className="study-next">
            <h2 className="section-heading">
              {path === "foundations"
                ? "Ready to apply the basics?"
                : path === "local"
                  ? "Try a timed Local Exam"
                  : "Practice a written response"}
            </h2>
            <p>
              {path === "foundations"
                ? "Move on to solution stoichiometry and structures, or try the diagnostic to decide what to review."
                : path === "local"
                  ? "Set aside 110 minutes for 60 questions. Mark guesses as you go so you can revisit them even if you guessed correctly."
                  : "Write a solution, score it step by step, then try a full National Part II paper. Part III also requires supervised lab practice."}
            </p>
            <div className="flex flex-wrap gap-5">
              {path === "foundations" ? (
                <>
                  <Link className="more" href="/study/local">
                    Local Exam path <ArrowRight size={15} />
                  </Link>
                  <Link className="more" href="/diagnostic">
                    Diagnostic
                  </Link>
                </>
              ) : (
                <>
                  {path === "national" && (
                    <Link className="more" href="/practice/written">
                      Written practice <ArrowRight size={15} />
                    </Link>
                  )}
                  <Link className="more" href="/resources#past-exams">
                    Past papers <ArrowRight size={15} />
                  </Link>
                  {path === "national" ? (
                    <Link className="more" href="/practice?difficulty=5">
                      Advanced problem set <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <Link className="more" href="/usnco-2027">
                      2027 exam details
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
