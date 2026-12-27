"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bookmark, Check, ChevronDown, Copy, RotateCcw } from "lucide-react";
import { useProgress } from "./ProgressProvider";
import { AnswerText, ProblemFields, ProblemSolution } from "./ProblemFields";
import { MathText } from "./MathText";
import { gradeProblem } from "@/lib/grading";
import { nextSteps, quizId, scoreQuestions } from "@/lib/recommendations";
import { subjectShortLabel } from "@/lib/labels";
import { pathNavLabels } from "@/lib/study-paths";
import type { DiagnosticDraft, Problem } from "@/lib/types";

type Answers = Record<string, string>;
const empty = { index: 0, answers: {}, skipped: [], updatedAt: "" } satisfies DiagnosticDraft;

export function Assessment({
  questions,
  diagnostic = false,
}: {
  questions: Problem[];
  diagnostic?: boolean;
}) {
  const {
    hydrated,
    progress,
    setQuizDraft,
    setDiagnosticDraft,
    setQuizResult,
    setDiagnosticResults,
  } = useProgress();
  const [draft, setDraft] = useState<DiagnosticDraft>(empty);
  const [result, setResult] = useState<Answers>();
  const [message, setMessage] = useState("");
  const [resumed, setResumed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const loaded = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = questions.length;
  const { index, answers, skipped } = draft;
  const problem = questions[index];
  const current = answers[problem.id] ?? "";
  const stored = diagnostic ? progress.diagnosticDraft : progress.quizDrafts?.[quizId];
  const previous = diagnostic
    ? progress.diagnosticResults?.answers
    : progress.quizResults?.[quizId]?.answers;
  const title = diagnostic ? "Study diagnostic" : "Equilibrium quiz";
  const answered = questions.filter(
    (p) => !!answers[p.id]?.trim() || skipped.includes(p.id),
  ).length;
  useEffect(() => {
    if (!hydrated || loaded.current) return;
    loaded.current = true;
    if (stored) {
      setDraft({ ...stored, index: Math.min(stored.index, total - 1) });
      setResumed(true);
    }
    if (previous && window.location.hash === "#results") setResult(previous);
  }, [hydrated, stored, previous, total]);

  function save(next: DiagnosticDraft) {
    setDraft(next);
    const value =
      next.index || next.skipped.length || Object.values(next.answers).some(Boolean)
        ? { ...next, updatedAt: new Date().toISOString() }
        : undefined;
    if (diagnostic) setDiagnosticDraft(value);
    else setQuizDraft(quizId, value);
    setMessage("");
    setConfirmReset(false);
  }
  function move(next: DiagnosticDraft) {
    save(next);
    heading.current?.focus();
  }
  function advance(skip = false) {
    if (!skip && !current.trim()) return;
    const updated = { ...answers };
    const omitted = skipped.filter((id) => id !== problem.id);
    if (skip) {
      delete updated[problem.id];
      omitted.push(problem.id);
    } else {
      const grade = gradeProblem(problem, current);
      if (grade.invalidFormat) {
        setMessage(grade.feedback);
        return;
      }
    }
    if (index + 1 < total) {
      move({ ...draft, index: index + 1, answers: updated, skipped: omitted });
      return;
    }
    // A user can go back after typing a malformed answer or clearing an earlier field.
    for (const [i, q] of questions.entries()) {
      if (omitted.includes(q.id)) {
        delete updated[q.id];
        continue;
      }
      const raw = updated[q.id] ?? "";
      const invalid = gradeProblem(q, raw);
      if (!raw.trim() || invalid.invalidFormat) {
        move({ ...draft, index: i, answers: updated, skipped: omitted });
        setMessage(
          !raw.trim() ? "Answer or skip this question before finishing." : invalid.feedback,
        );
        return;
      }
    }
    const { score, byTopic } = scoreQuestions(questions, updated);
    if (diagnostic) setDiagnosticResults(byTopic, updated);
    else setQuizResult(quizId, score, total, updated);
    setDraft(empty);
    setResult(updated);
    setResumed(false);
    setMessage("");
    heading.current?.focus();
  }

  function restart() {
    setResult(undefined);
    setResumed(false);
    move(empty);
    if (window.location.hash === "#results")
      window.history.replaceState(null, "", window.location.pathname);
  }
  return (
    <div className="activity-wrap">
      <header className="page-intro">
        <h1 className="page-title" ref={heading} tabIndex={-1}>
          {result ? (diagnostic ? "Diagnostic results" : "Quiz results") : title}
        </h1>
        <p>
          {result
            ? "Compare your answers with the worked solutions. Your latest result stays in this browser."
            : diagnostic
              ? "Find a starting point for your study plan. Skip unfamiliar questions. You’ll see recommendations and explanations at the end."
              : "Work through K, Q, ICE tables and shifts without hints. You’ll get a solution for each question at the end."}
        </p>
        <p className="text-ui-meta">
          {total} questions · {diagnostic ? "All subjects" : "Chemical equilibrium"}
        </p>
      </header>
      {result ? (
        <Results
          questions={questions}
          answers={result}
          diagnostic={diagnostic}
          restart={restart}
          resume={
            stored
              ? () => {
                  setResult(undefined);
                  heading.current?.focus();
                }
              : undefined
          }
        />
      ) : (
        <div className="activity-panel">
          {resumed && (
            <p role="status" className="text-sm text-primary mb-4">
              Your unfinished work has been restored.
            </p>
          )}
          <div className="activity-top" aria-live="polite">
            <span className="font-semibold text-foreground">
              Question {index + 1} of {total}
            </span>
            <span>
              {subjectShortLabel(problem.topic)}
              {skipped.includes(problem.id) && " · Skipped"}
            </span>
          </div>
          <progress aria-label="Questions answered or skipped" max={total} value={answered} />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              advance();
            }}
          >
            <ProblemFields
              key={problem.id}
              problem={problem}
              value={current}
              locked={!hydrated}
              setValue={(value) =>
                save({
                  ...draft,
                  answers: { ...answers, [problem.id]: value },
                  skipped: skipped.filter((id) => id !== problem.id),
                })
              }
            />
            {message && (
              <p className="text-destructive text-sm mt-4" role="alert">
                {message}
              </p>
            )}
            <div className="activity-bottom">
              <button
                type="button"
                className="more"
                disabled={!index}
                onClick={() => move({ ...draft, index: index - 1 })}
              >
                <ArrowLeft size={15} />
                Back
              </button>
              <div className="flex items-center gap-4">
                <button
                  className="more"
                  type="button"
                  disabled={!hydrated}
                  onClick={() => advance(true)}
                >
                  {index + 1 === total ? "Skip & finish" : "Skip"}
                </button>
                <button
                  type="submit"
                  className="action main"
                  disabled={!hydrated || !current.trim()}
                >
                  {index + 1 === total ? "Finish" : "Next"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
      {!result && (
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-ui-meta text-muted-foreground">
          <span className="mr-auto">Answers saved on this device</span>
          {previous && (
            <button
              className="more"
              onClick={() => {
                setResult(previous);
                heading.current?.focus();
              }}
            >
              Review last result
            </button>
          )}
          {(answered > 0 || index > 0) &&
            (confirmReset ? (
              <>
                <button className="text-destructive" onClick={restart}>
                  Discard draft
                </button>
                <button onClick={() => setConfirmReset(false)}>Cancel</button>
              </>
            ) : (
              <button onClick={() => setConfirmReset(true)}>Start over</button>
            ))}
        </div>
      )}
    </div>
  );
}

function Results({
  questions,
  answers,
  diagnostic,
  restart,
  resume,
}: {
  questions: Problem[];
  answers: Answers;
  diagnostic: boolean;
  restart: () => void;
  resume?: () => void;
}) {
  const { progress, toggleRevisitTopic } = useProgress();
  const [copy, setCopy] = useState("");
  const { score, skipped, rows } = scoreQuestions(questions, answers);
  const steps = nextSteps(rows, progress.completedLessons);
  const total = questions.length;
  const missed = total - score - skipped;
  const path =
    score / total < 0.45 ||
    (score / total < 0.65 &&
      rows.some((r) => !r.correct && ["stoichiometry", "atomic"].includes(r.problem.topic)))
      ? "foundations"
      : score / total < 0.78
        ? "local"
        : "national";
  const summary =
    "USNCO Guide " +
    (diagnostic ? "diagnostic" : "equilibrium quiz") +
    " · " +
    score +
    "/" +
    total +
    (steps.length ? " · Next lesson · " + steps[0].lesson.title : "");
  return (
    <>
      <section className="activity-panel mb-9">
        <h2 className="section-heading">
          {score} of {total} correct
        </h2>
        <p className="mt-1 text-ui-meta text-muted-foreground">
          {missed} incorrect · {skipped} skipped
        </p>
        <progress aria-label="Correct answers" max={total} value={score} />
        {!!steps.length && (
          <>
            <h3 className="subheading">What to study next</h3>
            <ol className="result-summary">
              {steps.map(({ lesson, reason }) => (
                <li key={lesson.slug}>
                  <span>{reason}</span>
                  <Link className="link" href={"/lessons/" + lesson.slug}>
                    {lesson.title}
                  </Link>
                  <Link className="more" href={"/lessons/" + lesson.slug + "#practice"}>
                    Practice <ArrowRight size={14} />
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
        {diagnostic && (
          <p className="text-muted-foreground text-ui mb-5">
            Each subject has only one or two questions. Use these results to choose what to review.
            An official past paper will give you a better measure of exam readiness.
          </p>
        )}
        <div className="flex flex-wrap gap-3 items-center">
          <Link
            href={diagnostic ? "/study/" + path : "/practice/equilibrium"}
            className="action main"
          >
            {diagnostic ? pathNavLabels[path] + " path" : "Equilibrium practice"}{" "}
            <ArrowRight size={16} />
          </Link>
          <button className="action" onClick={resume ?? restart}>
            <RotateCcw size={16} />
            {resume ? "Resume draft" : "Retake"}
          </button>
          <button
            className="more"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(summary);
                setCopy("Copied");
              } catch {
                setCopy(summary);
              }
            }}
          >
            <Copy size={15} />
            Copy summary
          </button>
        </div>
        {copy && (
          <p className="mt-2 text-sm text-muted-foreground" role="status">
            {copy}
          </p>
        )}
      </section>
      <h2 className="section-heading mb-4">Answer review</h2>
      <div className="problem-list">
        {rows
          .slice()
          .sort((a, b) => Number(a.correct) - Number(b.correct))
          .map(({ problem, answer, number, correct, lesson }) => {
            const saved = progress.revisitTopics.includes(problem.topic);
            return (
              <details key={problem.id} className="problem-details">
                <summary>
                  <span className="statement">
                    <strong>
                      Q{number} · {diagnostic ? subjectShortLabel(problem.topic) : lesson?.title}
                    </strong>
                  </span>
                  <span className={correct ? "solved" : "text-muted-foreground"}>
                    {correct ? "Correct" : answer ? "Incorrect" : "Skipped"}
                  </span>
                  <ChevronDown size={16} className="expander" />
                </summary>
                <div className="problem-runner">
                  <MathText>{problem.question}</MathText>
                  <p className="text-ui text-muted-foreground mt-4">
                    <strong>Your answer</strong> <AnswerText problem={problem} value={answer} />
                  </p>
                  <ProblemSolution problem={problem} />
                  <div className="problem-tools">
                    {lesson && (
                      <Link href={"/lessons/" + lesson.slug} className="related-lesson">
                        {lesson.title} <ArrowRight size={14} />
                      </Link>
                    )}
                    <Link href={"/practice/" + problem.topic}>Practice</Link>
                    <button
                      type="button"
                      aria-pressed={saved}
                      onClick={() => toggleRevisitTopic(problem.topic)}
                    >
                      {saved ? <Check size={15} /> : <Bookmark size={15} />}
                      {saved ? "Topic saved" : "Save topic"}
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
      </div>
    </>
  );
}
