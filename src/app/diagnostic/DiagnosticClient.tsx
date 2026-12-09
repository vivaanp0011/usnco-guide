"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, RotateCcw } from "lucide-react";
import { diagnosticQuestions } from "../../../content/problems/diagnostic";
import { MathText } from "@/components/MathText";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { useProgress } from "@/components/ProgressProvider";
import {
  recommendForDiagnosticTopic,
  type DiagnosticTopicStats,
} from "@/lib/recommendations";
import { subjectAreas } from "../../../content/curriculum";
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
  const {
    progress,
    hydrated,
    setDiagnosticDraft,
    setDiagnosticResults,
    toggleRevisitTopic,
  } = useProgress();

  const total = diagnosticQuestions.length;

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [skipped, setSkipped] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [resumedBanner, setResumedBanner] = useState(false);
  const [formatError, setFormatError] = useState<string | null>(null);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const syncedFromProvider = useRef(false);

  useEffect(() => {
    if (!hydrated || syncedFromProvider.current) return;
    syncedFromProvider.current = true;
    const draft = progress.diagnosticDraft;
    if (
      draft &&
      (draft.index > 0 ||
        Object.keys(draft.answers).length > 0 ||
        draft.skipped.length > 0)
    ) {
      setIndex(Math.min(Math.max(0, draft.index), total - 1));
      setAnswers(draft.answers);
      setSkipped(draft.skipped);
      setResumedBanner(true);
    }
    setDraftLoaded(true);
  }, [hydrated, progress.diagnosticDraft, total]);

  useEffect(() => {
    if (!hydrated || !draftLoaded || finished) return;
    const hasProgress =
      index > 0 || Object.keys(answers).length > 0 || skipped.length > 0;
    if (!hasProgress) {
      setDiagnosticDraft(undefined);
      return;
    }
    setDiagnosticDraft({
      index,
      answers,
      skipped,
      updatedAt: new Date().toISOString(),
    });
  }, [index, answers, skipped, hydrated, draftLoaded, finished, setDiagnosticDraft]);

  const q = diagnosticQuestions[index];
  const currentAnswer = answers[q.id] ?? "";
  const isCurrentSkipped = skipped.includes(q.id);

  const completedCount = useMemo(() => {
    let count = 0;
    for (const item of diagnosticQuestions) {
      if ((answers[item.id] ?? "").trim().length > 0 || skipped.includes(item.id)) {
        count += 1;
      }
    }
    return count;
  }, [answers, skipped]);

  const completionPct = Math.round((completedCount / total) * 100);

  const byTopic = useMemo(() => {
    const map: Record<string, DiagnosticTopicStats> = {};
    for (const item of diagnosticQuestions) {
      if (!map[item.diagnosticTopic]) {
        map[item.diagnosticTopic] = { correct: 0, total: 0, skipped: 0 };
      }
      map[item.diagnosticTopic].total += 1;
      const ans = answers[item.id];
      if (!ans || !ans.trim() || skipped.includes(item.id)) {
        map[item.diagnosticTopic].skipped += 1;
      } else if (scoreDiagnosticItem(item, ans)) {
        map[item.diagnosticTopic].correct += 1;
      }
    }
    return map;
  }, [answers, skipped]);

  function submitAnswer(value: string) {
    const nextAnswers = { ...answers, [q.id]: value };
    const nextSkipped = skipped.filter((id) => id !== q.id);
    setFormatError(null);
    setAnswers(nextAnswers);
    setSkipped(nextSkipped);
  }

  function finishDiagnostic(
    finalAnswers: Record<string, string>,
    finalSkipped: string[],
  ) {
    const results: Record<string, { correct: number; total: number; skipped: number }> = {};
    for (const item of diagnosticQuestions) {
      if (!results[item.diagnosticTopic]) {
        results[item.diagnosticTopic] = { correct: 0, total: 0, skipped: 0 };
      }
      results[item.diagnosticTopic].total += 1;
      const ans = finalAnswers[item.id];
      if (!ans || !ans.trim() || finalSkipped.includes(item.id)) {
        results[item.diagnosticTopic].skipped += 1;
      } else if (scoreDiagnosticItem(item, ans)) {
        results[item.diagnosticTopic].correct += 1;
      }
    }
    setDiagnosticResults(results);
    setResumedBanner(false);
    setFinished(true);
  }

  function next() {
    if (!currentAnswer.trim()) return;
    if (q.type === "numeric") {
      const check = gradeNumericAnswer(currentAnswer, Number(q.answer), {
        tolerance: q.tolerance,
        answerUnit: q.answerUnit,
        requireUnit: q.requireUnit,
      });
      if (check.invalidFormat) {
        setFormatError(check.feedback);
        return;
      }
    }
    setFormatError(null);
    const nextSkipped = skipped.filter((id) => id !== q.id);
    const mergedAnswers = { ...answers, [q.id]: currentAnswer };
    if (index + 1 < total) {
      const nextIndex = index + 1;
      setAnswers(mergedAnswers);
      setSkipped(nextSkipped);
      setIndex(nextIndex);
    } else {
      finishDiagnostic(mergedAnswers, nextSkipped);
    }
  }

  function skipCurrent() {
    setFormatError(null);
    const nextAnswers = { ...answers };
    delete nextAnswers[q.id];
    const nextSkipped = skipped.includes(q.id) ? skipped : [...skipped, q.id];
    setAnswers(nextAnswers);
    setSkipped(nextSkipped);
    if (index + 1 < total) {
      setIndex(index + 1);
    } else {
      finishDiagnostic(nextAnswers, nextSkipped);
    }
  }

  function goPrevious() {
    setFormatError(null);
    setIndex(Math.max(0, index - 1));
  }

  function restart() {
    setFormatError(null);
    setAnswers({});
    setSkipped([]);
    setIndex(0);
    setFinished(false);
    setResumedBanner(false);
    setDiagnosticDraft(undefined);
  }

  if (finished) {
    const totalCorrect = Object.values(byTopic).reduce((s, v) => s + v.correct, 0);
    const totalSkipped = Object.values(byTopic).reduce((s, v) => s + v.skipped, 0);
    const totalIncorrect = total - totalCorrect - totalSkipped;
    const overallPct = Math.round((totalCorrect / total) * 100);

    const foundationGap =
      (byTopic.stoichiometry && byTopic.stoichiometry.correct < byTopic.stoichiometry.total) ||
      (byTopic.atomic && byTopic.atomic.correct < byTopic.atomic.total);

    const suggestedPath =
      overallPct < 45 || (foundationGap && overallPct < 65)
        ? {
            href: "/study/foundations",
            label: "Start with Foundations",
            reason: "Core stoichiometry or atomic gaps showed up in this check.",
          }
        : overallPct < 78
          ? {
              href: "/study/local",
              label: "Start with Local Exam path",
              reason: "You have core basics down; focus on Local Exam breadth next.",
            }
          : {
              href: "/study/national",
              label: "Start with National Exam path",
              reason: "Strong baseline across most topics; focus on deeper derivations.",
            };

    const sortedTopics = Object.entries(byTopic).sort(([, a], [, b]) => {
      const aNeeds = a.correct < a.total ? 0 : 1;
      const bNeeds = b.correct < b.total ? 0 : 1;
      if (aNeeds !== bNeeds) return aNeeds - bNeeds;
      return a.correct / a.total - b.correct / b.total;
    });

    const topicsNeedingWork = sortedTopics.filter(([, s]) => s.correct < s.total);
    const topicsPassed = sortedTopics.filter(([, s]) => s.correct >= s.total);

    return (
      <div className="max-w-3xl space-y-10">
        <header className="border-b border-border pb-8">
          <h1 className="page-title">Diagnostic results</h1>
          <p className="mt-3 text-ui text-muted-foreground">
            Saved in this browser. Missed and skipped topics are ordered first below—this check
            guides where to start and does not predict official USNCO cutoffs.
          </p>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
            <div>
              <p className="text-ui-meta text-muted-foreground">Summary</p>
              <p className="mt-1 font-mono text-3xl font-medium tabular-nums text-foreground">
                {totalCorrect} / {total}{" "}
                <span className="text-base text-muted-foreground">({overallPct}%)</span>
              </p>
              <p className="mt-1.5 font-mono text-xs tabular-nums text-muted-foreground">
                {totalCorrect} correct · {totalIncorrect} incorrect · {totalSkipped} skipped
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const first = topicsNeedingWork[0];
                  const start =
                    first &&
                    recommendForDiagnosticTopic(first[0], byTopic, progress.completedLessons)[0];
                  const line = start
                    ? `I scored ${totalCorrect}/${total} on the USNCO Guide diagnostic. Starting with ${start.lesson.title}. https://usncoguide.vercel.app/diagnostic`
                    : `I scored ${totalCorrect}/${total} on the USNCO Guide diagnostic. https://usncoguide.vercel.app/diagnostic`;
                  void navigator.clipboard?.writeText(line);
                }}
                className="inline-flex h-10 items-center rounded-md border border-input px-4 text-sm text-foreground transition-colors hover:border-foreground"
              >
                Copy score summary
              </button>
              <Link
                href={suggestedPath.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                {suggestedPath.label}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-input px-4 text-sm text-foreground transition-colors hover:border-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden />
                Retake
              </button>
            </div>
          </div>
          <p className="mt-4 text-ui-meta text-muted-foreground">{suggestedPath.reason}</p>
        </header>

        {topicsNeedingWork.length > 0 && (
          <section className="space-y-4">
            <div>
              <h2 className="section-heading">Focus first</h2>
              <p className="mt-1 text-ui-meta text-muted-foreground">
                Topics with missed or skipped questions, including any uncompleted prerequisites.
              </p>
            </div>

            <ul className="divide-y divide-border border-y border-border">
              {topicsNeedingWork.map(([topicId, stats]) => {
                const area = subjectAreas.find((s) => s.id === topicId);
                const tentative = stats.total < PRELIMINARY_THRESHOLD;
                const recs = recommendForDiagnosticTopic(
                  topicId,
                  byTopic,
                  progress.completedLessons,
                );
                const isRevisit = progress.revisitTopics.includes(topicId);
                const missed = stats.total - stats.correct - stats.skipped;
                const pct = Math.round((stats.correct / stats.total) * 100);

                return (
                  <li key={topicId} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="subheading text-foreground">{area?.title ?? topicId}</h3>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {stats.correct}/{stats.total} correct
                        {missed > 0 ? ` · ${missed} wrong` : ""}
                        {stats.skipped > 0 ? ` · ${stats.skipped} skipped` : ""}
                      </span>
                    </div>

                    <div className="mt-2.5 h-1 w-full bg-border">
                      <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
                    </div>

                    {tentative && (
                      <p className="mt-2 text-ui-meta text-muted-foreground">
                        Tentative result (1 question tested in this subject).
                      </p>
                    )}

                    {recs.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {recs.map((rec) => (
                          <li key={rec.lesson.slug} className="text-ui-meta">
                            <Link href={`/lessons/${rec.lesson.slug}`} className="link font-medium">
                              {rec.lesson.title}
                            </Link>
                            <span className="text-muted-foreground"> — {rec.reason}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleRevisitTopic(topicId)}
                        aria-pressed={isRevisit}
                        className={cn(
                          "inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs transition-colors",
                          isRevisit
                            ? "border-foreground bg-foreground text-background"
                            : "border-input text-foreground hover:border-foreground",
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
                      <Link href={`/practice/${topicId}`} className="link text-xs">
                        Practice {area?.title ?? topicId}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {topicsPassed.length > 0 && (
          <section className="space-y-4">
            <div>
              <h2 className="section-heading">No gaps found in this check</h2>
              <p className="mt-1 text-ui-meta text-muted-foreground">
                You answered every diagnostic question correctly in these subjects. One-question
                results are still tentative—try a quick practice set if you want to be sure.
              </p>
            </div>
            <ul className="divide-y divide-border border-y border-border">
              {topicsPassed.map(([topicId, stats]) => {
                const area = subjectAreas.find((s) => s.id === topicId);
                const tentative = stats.total < PRELIMINARY_THRESHOLD;
                return (
                  <li
                    key={topicId}
                    className="flex flex-wrap items-baseline justify-between gap-3 py-3.5"
                  >
                    <div>
                      <span className="text-ui font-medium text-foreground">
                        {area?.title ?? topicId}
                      </span>
                      {tentative && (
                        <span className="ml-2 font-mono text-xs text-muted-foreground">
                          (tentative · 1 question)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="font-mono tabular-nums text-foreground">
                        {stats.correct} / {stats.total}
                      </span>
                      <Link href={`/practice/${topicId}`} className="link">
                        Practice
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <header className="border-b border-border pb-8">
        <h1 className="page-title">Find your starting point</h1>
        <p className="mt-3 text-prose text-muted-foreground">
          A {total}-question check across core USNCO subjects (~5–10 minutes). Skip any question
          you do not know—your progress saves automatically if you leave or refresh.
        </p>

        {resumedBanner && (
          <div
            role="status"
            className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-input bg-muted/40 px-4 py-3 text-ui-meta text-foreground"
          >
            <span>
              Resumed your saved diagnostic ({completedCount} of {total} completed).
            </span>
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-xs text-foreground transition-colors hover:border-foreground"
            >
              <RotateCcw className="size-3" aria-hidden />
              Restart
            </button>
          </div>
        )}

        <div className="mt-6 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs tabular-nums text-muted-foreground">
            <span>
              Question {index + 1} of {total}
            </span>
            <span>
              {completedCount} of {total} completed ({completionPct}%)
            </span>
          </div>
          <div
            className="h-1.5 w-full bg-border"
            role="progressbar"
            aria-valuenow={completionPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Diagnostic completion"
          >
            <div
              className="h-full bg-foreground transition-all duration-150"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </header>

      <div className="py-8">
        <div className="text-prose text-foreground">
          <MathText>{q.question}</MathText>
        </div>

        {isCurrentSkipped && !currentAnswer.trim() && (
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            Previously marked as “I don&apos;t know / Skip”. You can answer now or keep moving.
          </p>
        )}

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
                      "flex min-h-[44px] cursor-pointer items-start gap-3 px-3 py-3 transition-colors duration-150 focus-within:ring-2 focus-within:ring-inset",
                      selected
                        ? "bg-foreground text-background focus-within:ring-background"
                        : "text-foreground hover:bg-muted/60 focus-within:ring-foreground",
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
              placeholder={q.answerUnit ? `e.g. 0.02 or 0.02 ${q.answerUnit}` : "Enter value"}
              aria-invalid={Boolean(formatError)}
              aria-describedby={formatError ? "diag-numeric-error" : undefined}
            />
            {formatError && (
              <p id="diag-numeric-error" role="alert" className="mt-2 text-ui-meta text-foreground">
                {formatError}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={goPrevious}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-input px-4 text-sm text-foreground transition-colors hover:border-foreground disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Previous
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={skipCurrent}
              className="inline-flex h-10 items-center rounded-md border border-input px-4 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              I don&apos;t know (skip)
            </button>

            <button
              type="button"
              disabled={!currentAnswer.trim()}
              onClick={next}
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
            >
              {index + 1 === total ? "Finish diagnostic" : "Next question"}
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}