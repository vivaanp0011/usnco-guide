"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, RotateCcw } from "lucide-react";
import { diagnosticQuestions } from "../../../content/problems/diagnostic";
import { MathText } from "@/components/MathText";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { useProgress } from "@/components/ProgressProvider";
import { recommendLessonsForTopic } from "@/lib/recommendations";
import { subjectAreas, lessons } from "../../../content/curriculum";
import { cn } from "@/lib/utils";

const PRELIMINARY_THRESHOLD = 2;
const LETTERS = "ABCDEF";

function scoreDiagnosticItem(
  item: (typeof diagnosticQuestions)[number],
  response: string | undefined,
): boolean {
  if (!response) return false;
  if (item.type === "mc") return gradeMcAnswer(response, String(item.answer));
  return gradeNumericAnswer(response, Number(item.answer), {
    tolerance: item.tolerance,
    answerUnit: item.answerUnit,
    requireUnit: item.requireUnit,
  }).correct;
}

export function DiagnosticClient() {
  const { progress, setDiagnosticResults, toggleRevisitTopic } = useProgress();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  const q = diagnosticQuestions[index];
  const total = diagnosticQuestions.length;
  const currentAnswer = answers[q.id] ?? "";
  const percent = Math.round(((index + 1) / total) * 100);

  const byTopic = useMemo(() => {
    const map: Record<string, { correct: number; total: number }> = {};
    for (const item of diagnosticQuestions) {
      if (!map[item.diagnosticTopic]) map[item.diagnosticTopic] = { correct: 0, total: 0 };
      map[item.diagnosticTopic].total += 1;
      if (scoreDiagnosticItem(item, answers[item.id])) {
        map[item.diagnosticTopic].correct += 1;
      }
    }
    return map;
  }, [answers]);

  function submitAnswer(value: string) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  }

  function finishDiagnostic(finalAnswers: Record<string, string>) {
    const results: Record<string, { correct: number; total: number }> = {};
    for (const item of diagnosticQuestions) {
      if (!results[item.diagnosticTopic]) results[item.diagnosticTopic] = { correct: 0, total: 0 };
      results[item.diagnosticTopic].total += 1;
      if (scoreDiagnosticItem(item, finalAnswers[item.id])) {
        results[item.diagnosticTopic].correct += 1;
      }
    }
    setDiagnosticResults(results);
    setFinished(true);
  }

  function next() {
    if (!currentAnswer.trim()) return;
    if (index + 1 < total) setIndex(index + 1);
    else finishDiagnostic(answers);
  }

  function retake() {
    setAnswers({});
    setIndex(0);
    setFinished(false);
  }

  if (finished) {
    const totalCorrect = Object.values(byTopic).reduce((s, v) => s + v.correct, 0);
    const overallPct = Math.round((totalCorrect / total) * 100);
    const suggestedPath =
      overallPct < 45
        ? { href: "/study/foundations", label: "Start with Foundations" }
        : overallPct < 78
          ? { href: "/study/local", label: "Start with Local Exam path" }
          : { href: "/study/national", label: "Jump to National Exam path" };

    return (
      <div className="max-w-3xl space-y-10">
        <header className="border-b border-border pb-8">
          <h1 className="page-title">Diagnostic results</h1>
          <p className="mt-3 text-ui text-muted-foreground">
            Saved in this browser. Use the topic breakdown below to decide where to start—this check
            does not predict official USNCO cutoffs.
          </p>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
            <div>
              <p className="text-ui-meta text-muted-foreground">Overall score</p>
              <p className="mt-1 font-mono text-3xl font-medium tabular-nums text-foreground">
                {totalCorrect} / {total}{" "}
                <span className="text-base text-muted-foreground">({overallPct}%)</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={suggestedPath.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                {suggestedPath.label}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={retake}
                className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-border px-4 text-sm text-foreground transition-colors hover:border-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden />
                Retake
              </button>
            </div>
          </div>
        </header>

        <ul className="divide-y divide-border border-b border-border">
          {Object.entries(byTopic).map(([topicId, stats]) => {
            const area = subjectAreas.find((s) => s.id === topicId);
            const preliminary = stats.total < PRELIMINARY_THRESHOLD;
            const recs = recommendLessonsForTopic(topicId);
            const isRevisit = progress.revisitTopics.includes(topicId);
            const pct = Math.round((stats.correct / stats.total) * 100);

            return (
              <li key={topicId} className="py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="subheading text-foreground">{area?.title ?? topicId}</h2>
                  <span className="font-mono text-sm tabular-nums text-foreground">
                    {stats.correct} / {stats.total}
                  </span>
                </div>

                <div className="mt-2.5 h-1 w-full bg-border">
                  <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
                </div>

                {preliminary ? (
                  <p className="mt-2 text-ui-meta text-muted-foreground">
                    Preliminary check (1 question in this topic)
                  </p>
                ) : null}

                {recs.length > 0 ? (
                  <p className="mt-3 text-ui-meta text-muted-foreground">
                    Recommended:{" "}
                    {recs.map((slug, i) => {
                      const l = lessons.find((x) => x.slug === slug);
                      return (
                        <span key={slug}>
                          <Link href={`/lessons/${slug}`} className="link">
                            {l?.title}
                          </Link>
                          {i < recs.length - 1 ? " · " : ""}
                        </span>
                      );
                    })}
                  </p>
                ) : (
                  <p className="mt-3 text-ui-meta text-muted-foreground">
                    Browse the curriculum for related units.
                  </p>
                )}

                {stats.correct < stats.total && (
                  <button
                    type="button"
                    onClick={() => toggleRevisitTopic(topicId)}
                    aria-pressed={isRevisit}
                    className={cn(
                      "mt-4 inline-flex h-8 items-center gap-1.5 rounded-sm border px-3 text-xs transition-colors",
                      isRevisit
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-foreground hover:border-foreground",
                    )}
                  >
                    {isRevisit ? (
                      <>
                        <BookmarkCheck className="size-3.5" aria-hidden />
                        Saved to revisit
                      </>
                    ) : (
                      <>
                        <Bookmark className="size-3.5" aria-hidden />
                        Save to revisit
                      </>
                    )}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <header className="border-b border-border pb-8">
        <h1 className="page-title">Find your starting point</h1>
        <p className="mt-3 text-prose text-muted-foreground">
          A {total}-question check across core USNCO subjects. Results point to lessons worth
          reviewing first.
        </p>

        <div className="mt-6 space-y-2">
          <div className="flex items-baseline justify-between font-mono text-xs tabular-nums text-muted-foreground">
            <span>
              Question {index + 1} / {total}
            </span>
            <span>{percent}%</span>
          </div>
          <div
            className="h-1 w-full bg-border"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Diagnostic progress"
          >
            <div
              className="h-full bg-foreground transition-all duration-150"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </header>

      <div className="py-8">
        <div className="text-prose text-foreground">
          <MathText>{q.question}</MathText>
        </div>

        {q.type === "mc" && q.choices && (
          <ul
            className="mt-6 divide-y divide-border border-y border-border"
            role="radiogroup"
            aria-label="Answer choices"
          >
            {q.choices.map((c, i) => {
              const letter = LETTERS[i];
              const selected = currentAnswer === letter;
              return (
                <li key={letter}>
                  <label
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-start gap-3 px-3 py-3 transition-colors duration-150",
                      selected
                        ? "bg-foreground text-background"
                        : "text-foreground hover:bg-muted/60",
                    )}
                  >
                    <input
                      type="radio"
                      name={`diag-${q.id}`}
                      checked={selected}
                      onChange={() => submitAnswer(letter)}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        "mt-0.5 font-mono text-xs font-medium",
                        selected ? "text-background/80" : "text-muted-foreground",
                      )}
                    >
                      {letter}.
                    </span>
                    <span className="text-ui leading-relaxed">
                      <MathText inline>{c}</MathText>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}

        {q.type === "numeric" && (
          <div className="mt-6">
            <label htmlFor="diag-numeric" className="block text-sm font-medium text-foreground">
              Your answer{q.answerUnit ? ` (${q.answerUnit})` : ""}
            </label>
            <input
              id="diag-numeric"
              type="text"
              inputMode="decimal"
              className="ui-input mt-2 w-full max-w-sm font-mono tabular-nums"
              value={currentAnswer}
              onChange={(e) => submitAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && currentAnswer.trim()) {
                  e.preventDefault();
                  next();
                }
              }}
              placeholder="Enter value"
            />
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-border px-4 text-sm text-foreground transition-colors hover:border-foreground disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Previous
          </button>

          <button
            type="button"
            disabled={!currentAnswer.trim()}
            onClick={next}
            className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
          >
            {index + 1 === total ? "Finish diagnostic" : "Next question"}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}