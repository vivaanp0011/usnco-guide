"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ListChecks, X } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { practiceProblems, practiceProblemHref } from "@/lib/practice-bank";
import { problemTitle } from "@/lib/problem-display";
import { examIds, scoreSheet, secondsLeft } from "@/lib/paper-practice";
import { writtenIndex } from "../../../content/written-index";
import { writtenScore } from "@/lib/written-scores";
import { papers } from "../../../content/exam-practice";
import { nextLesson, studySequence } from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import { quizId } from "@/lib/recommendations";
import { StudyPaths } from "@/components/StudyPaths";
import { ProgressCatalog } from "./ProgressCatalog";
import { Backup } from "./Backup";

export function ProgressClient() {
  const { progress, toggleBookmark, toggleRevisitTopic, hydrated } = useProgress();
  const { completedLessons, problemAttempts, diagnosticResults, diagnosticDraft } = progress;
  const next = nextLesson(progress);
  const complete = studySequence.filter((l) => completedLessons.includes(l.slug)).length;
  const attempts = practiceProblems
    .filter((p) => problemAttempts[p.id])
    .sort((a, b) => problemAttempts[b.id].lastAt.localeCompare(problemAttempts[a.id].lastAt));
  const solved = attempts.filter((p) => problemAttempts[p.id].lastCorrect);
  const alone = solved.filter((p) => !problemAttempts[p.id].solutionViewed).length;
  const retry = attempts.length - alone;
  const saved = practiceProblems.filter((p) => progress.bookmarks.includes(p.id));
  const recentSet = (progress.lastReview ?? []).flatMap((row) => {
    const problem = practiceProblems.find((p) => p.id === row.id);
    return problem ? [{ problem, outcome: row.outcome }] : [];
  });
  const quiz = progress.quizResults?.[quizId];
  const diagnostic = Object.values(diagnosticResults?.byTopic ?? {});
  const scores = [
    {
      title: "Diagnostic",
      href: "/diagnostic",
      draft: diagnosticDraft,
      review: diagnosticResults?.answers,
      score: diagnostic.reduce((n, s) => n + s.correct, 0),
      total: diagnostic.reduce((n, s) => n + s.total, 0),
    },
    {
      title: "Equilibrium quiz",
      href: "/quiz/equilibrium",
      draft: progress.quizDrafts?.[quizId],
      review: quiz?.answers,
      score: quiz?.score,
      total: quiz?.total,
    },
  ];

  return (
    <>
      <div className="progress-metrics">
        <a href="#progress-lessons">
          <strong>
            {complete} <span>/ {studySequence.length}</span>
          </strong>
          Lessons complete
        </a>
        <Link href="/practice?status=correct">
          <strong>
            {solved.length} <span>/ {practiceProblems.length}</span>
          </strong>
          Problems solved
        </Link>
        <Link href="/practice?status=retry">
          <strong>{retry}</strong>To review
        </Link>
        <a href="#saved">
          <strong>{saved.length}</strong>Saved problems
        </a>
      </div>
      <div className="resume-banner">
        <div>
          <span className="eyebrow">
            {next
              ? progress.lastLessonSlug
                ? "Continue learning"
                : "Start here"
              : "All lessons complete"}
          </span>
          <h2 className="section-heading">{next?.title ?? "Keep your skills fresh"}</h2>
          <p>
            {retry
              ? "Review missed problems and those where you used help."
              : "Test your recall with a set of five problems from different subjects."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {next && (
            <Link className="action main" href={"/lessons/" + next.slug}>
              <BookOpen size={16} />
              Open lesson
            </Link>
          )}
          <Link className="action" href="/practice/review">
            <ListChecks size={16} />
            Mixed review
          </Link>
        </div>
      </div>
      <section className="mb-12">
        <h2 className="section-heading mb-5">By study path</h2>
        <StudyPaths />
      </section>
      <div className="progress-columns">
        <ProgressCatalog />
        <div className="record-column">
          <section>
            <h2 className="section-heading">Assessments</h2>
            {scores.map((s) => (
              <div className="record-row" key={s.href}>
                <div>
                  <h3>{s.title}</h3>
                  {!!s.total && (
                    <p>
                      Last score · {s.score} / {s.total}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  {s.review && (
                    <Link className="more" href={s.href + "#results"}>
                      Results
                    </Link>
                  )}
                  <Link className="more" href={s.href}>
                    {s.draft ? "Resume" : s.total ? "Retake" : "Start"} <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
            {examIds.map((id) => {
              const sheet = progress.examSheets?.[id];
              if (!sheet) return null;
              const finished =
                sheet.finishedAt || (sheet.timed && secondsLeft(id, sheet, Date.now()) === 0);
              return (
                <div className="record-row" key={id}>
                  <div>
                    <h3>{papers[id].label}</h3>
                    <p>
                      {finished
                        ? scoreSheet(id, sheet).score + " / 60 correct"
                        : sheet.answers.replaceAll("-", "").length + " / 60 answered"}
                    </p>
                  </div>
                  <Link className="more" href={"/practice/exam?paper=" + id}>
                    {finished ? "Results" : "Resume"} <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
            {writtenIndex.map((row) => {
              const score = writtenScore(progress.written?.[row.slug]);
              if (!score.started) return null;
              return (
                <div className="record-row" key={row.slug}>
                  <div>
                    <h3>{row.title}</h3>
                    <p>
                      Written · {score.status}
                      {score.complete ? " · Self-scored" : ""}
                    </p>
                  </div>
                  <Link className="more" href={"/practice/written/" + row.slug}>
                    {score.complete ? "Review" : "Resume"} <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
            {recentSet.length > 0 && (
              <details className="mt-4">
                <summary className="text-ui text-primary">
                  Mixed review · {recentSet.filter((r) => r.outcome === "correct").length} /{" "}
                  {recentSet.length} on the first try
                </summary>
                {recentSet.map(({ problem: p, outcome }, i) => (
                  <div className="record-row" key={i}>
                    <Link className="link" href={practiceProblemHref(p.topic, p.id)}>
                      {problemTitle(p)}
                    </Link>
                    <small>
                      {outcome === "correct"
                        ? "Correct"
                        : outcome === "incorrect"
                          ? "Missed"
                          : outcome === "skipped"
                            ? "Skipped"
                            : "With help"}
                    </small>
                  </div>
                ))}
              </details>
            )}
            {diagnosticResults && (
              <details className="mt-4">
                <summary className="text-ui text-primary">Diagnostic by subject</summary>
                {Object.entries(diagnosticResults.byTopic).map(([id, stat]) => (
                  <div className="record-row" key={id}>
                    <Link href={"/practice/" + id} className="link">
                      {subjectShortLabel(id)}
                    </Link>
                    <small>
                      {stat.correct} / {stat.total}
                      {stat.skipped ? " · " + stat.skipped + " skipped" : ""}
                    </small>
                  </div>
                ))}
              </details>
            )}
          </section>
          <section id="saved">
            <div className="group-heading">
              <h2 className="section-heading">Saved problems</h2>
              {!!saved.length && (
                <Link href="/practice?status=bookmarked" className="more">
                  Practice saved <ArrowRight size={15} />
                </Link>
              )}
            </div>
            {saved.length ? (
              saved.map((p) => (
                <div key={p.id} className="record-row">
                  <Link href={practiceProblemHref(p.topic, p.id)} className="link">
                    {problemTitle(p)}
                  </Link>
                  <button
                    className="icon-btn"
                    aria-label={"Remove " + problemTitle(p) + " from saved"}
                    onClick={() => toggleBookmark(p.id)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))
            ) : (
              <p>Use Save on a practice problem to keep it here.</p>
            )}
          </section>
          {!!progress.revisitTopics.length && (
            <section>
              <h2 className="section-heading">Subjects to revisit</h2>
              {progress.revisitTopics.map((id) => (
                <div className="record-row" key={id}>
                  <Link className="link" href={"/practice/" + id}>
                    {subjectShortLabel(id)}
                  </Link>
                  <button
                    className="icon-btn"
                    aria-label={"Remove " + subjectShortLabel(id)}
                    onClick={() => toggleRevisitTopic(id)}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </section>
          )}
          <section>
            <div className="group-heading">
              <h2 className="section-heading">Recent practice</h2>
              <Link
                className="more"
                href={attempts.length ? "/practice?status=attempted" : "/practice"}
              >
                Problem bank <ArrowRight size={15} />
              </Link>
            </div>
            {attempts.length ? (
              <>
                <p>
                  {alone} solved independently · {solved.length - alone} with help
                </p>
                {attempts.slice(0, 6).map((p) => {
                  const row = problemAttempts[p.id];
                  return (
                    <div className="record-row" key={p.id}>
                      <Link className="link" href={practiceProblemHref(p.topic, p.id)}>
                        {problemTitle(p)}
                      </Link>
                      <small>
                        {row.lastCorrect
                          ? row.solutionViewed
                            ? "With help"
                            : "Solved"
                          : row.attempts
                            ? "Try again"
                            : "Viewed"}{" "}
                        · {row.attempts} {row.attempts === 1 ? "try" : "tries"}
                      </small>
                    </div>
                  );
                })}
              </>
            ) : (
              <p>
                {hydrated ? "Your latest attempts will appear here." : "Loading local progress…"}
              </p>
            )}
          </section>
        </div>
      </div>
      <Backup />
    </>
  );
}
