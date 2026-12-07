"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { equilibriumQuizQuestions } from "../../../../content/problems/equilibrium-quiz";
import { MathText } from "@/components/MathText";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { useProgress } from "@/components/ProgressProvider";
import { cn } from "@/lib/utils";

const QUIZ_ID = "equilibrium-mastery";
const LETTERS = "ABCDEF";

function scoreQuizItem(
  item: (typeof equilibriumQuizQuestions)[number],
  response: string | undefined,
): boolean {
  if (!response?.trim()) return false;
  if (item.type === "mc") return gradeMcAnswer(response, String(item.answer));
  return gradeNumericAnswer(response, Number(item.answer), {
    tolerance: item.tolerance,
    answerUnit: item.answerUnit,
    requireUnit: item.requireUnit,
  }).correct;
}

export function EquilibriumQuizClient() {
  const { progress, hydrated, setQuizDraft, setQuizResult } = useProgress();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [skipped, setSkipped] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [resumedBanner, setResumedBanner] = useState(false);
  const [formatError, setFormatError] = useState<string | null>(null);
  const restoredOnce = useRef(false);

  const total = equilibriumQuizQuestions.length;

  useEffect(() => {
    if (!hydrated || restoredOnce.current) return;
    restoredOnce.current = true;
    const draft = progress.quizDrafts?.[QUIZ_ID];
    if (
      draft &&
      (draft.index > 0 ||
        Object.keys(draft.answers).length > 0 ||
        draft.skipped.length > 0)
    ) {
      setIdx(Math.min(Math.max(0, draft.index), total - 1));
      setAnswers(draft.answers);
      setSkipped(draft.skipped);
      setResumedBanner(true);
    }
  }, [hydrated, progress.quizDrafts, total]);

  const q = equilibriumQuizQuestions[idx];
  const response = answers[q.id] ?? "";
  const isCurrentSkipped = skipped.includes(q.id);

  const completedCount = useMemo(() => {
    let count = 0;
    for (const item of equilibriumQuizQuestions) {
      if ((answers[item.id] ?? "").trim().length > 0 || skipped.includes(item.id)) {
        count += 1;
      }
    }
    return count;
  }, [answers, skipped]);

  const percent = Math.round((completedCount / total) * 100);

  function persistDraft(
    nextIndex: number,
    nextAnswers: Record<string, string>,
    nextSkipped: string[],
  ) {
    setQuizDraft(QUIZ_ID, {
      index: nextIndex,
      answers: nextAnswers,
      skipped: nextSkipped,
      updatedAt: new Date().toISOString(),
    });
  }

  function updateAnswer(value: string) {
    const nextAnswers = { ...answers, [q.id]: value };
    const nextSkipped = skipped.filter((id) => id !== q.id);
    setFormatError(null);
    setAnswers(nextAnswers);
    setSkipped(nextSkipped);
    persistDraft(idx, nextAnswers, nextSkipped);
  }

  function finishQuiz(finalAnswers: Record<string, string>, finalSkipped: string[]) {
    let finalScore = 0;
    for (const item of equilibriumQuizQuestions) {
      const ans = finalAnswers[item.id];
      if (!ans || !ans.trim() || finalSkipped.includes(item.id)) continue;
      if (scoreQuizItem(item, ans)) finalScore += 1;
    }
    setQuizResult(QUIZ_ID, finalScore, total);
    setResumedBanner(false);
    setDone(true);
  }

  function submit() {
    if (!response.trim()) return;
    if (q.type === "numeric") {
      const check = gradeNumericAnswer(response, Number(q.answer), {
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
    if (idx + 1 >= total) {
      setSkipped(nextSkipped);
      finishQuiz(answers, nextSkipped);
    } else {
      const nextIdx = idx + 1;
      setSkipped(nextSkipped);
      setIdx(nextIdx);
      persistDraft(nextIdx, answers, nextSkipped);
    }
  }

  function skipCurrent() {
    setFormatError(null);
    const nextAnswers = { ...answers };
    delete nextAnswers[q.id];
    const nextSkipped = skipped.includes(q.id) ? skipped : [...skipped, q.id];
    setAnswers(nextAnswers);
    setSkipped(nextSkipped);
    if (idx + 1 >= total) {
      finishQuiz(nextAnswers, nextSkipped);
    } else {
      const nextIdx = idx + 1;
      setIdx(nextIdx);
      persistDraft(nextIdx, nextAnswers, nextSkipped);
    }
  }

  function goPrevious() {
    setFormatError(null);
    const prevIdx = Math.max(0, idx - 1);
    setIdx(prevIdx);
    persistDraft(prevIdx, answers, skipped);
  }

  function reset() {
    setFormatError(null);
    setIdx(0);
    setAnswers({});
    setSkipped([]);
    setDone(false);
    setResumedBanner(false);
    setQuizDraft(QUIZ_ID, undefined);
  }

  if (done) {
    const reviewItems = equilibriumQuizQuestions.map((item) => {
      const raw = answers[item.id]?.trim() ?? "";
      const wasSkipped = !raw || skipped.includes(item.id);
      const isCorrect = !wasSkipped && scoreQuizItem(item, raw);
      return { item, raw, wasSkipped, isCorrect };
    });
    const correctCount = reviewItems.filter((r) => r.isCorrect).length;
    const skippedCount = reviewItems.filter((r) => r.wasSkipped).length;
    const wrongCount = total - correctCount - skippedCount;
    const pct = Math.round((correctCount / total) * 100);

    return (
      <div className="max-w-3xl space-y-10">
        <header className="border-b border-border pb-8">
          <h1 className="page-title">Equilibrium mastery quiz</h1>
          <p className="mt-2 text-ui text-muted-foreground">
            Saved to your local study progress. Review each question and worked solution below.
          </p>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
            <div>
              <p className="text-ui-meta text-muted-foreground">Final score</p>
              <p className="mt-1 font-mono text-3xl font-medium tabular-nums text-foreground">
                {correctCount} / {total}{" "}
                <span className="text-base text-muted-foreground">({pct}%)</span>
              </p>
              <p className="mt-1.5 font-mono text-xs tabular-nums text-muted-foreground">
                {correctCount} correct · {wrongCount} incorrect · {skippedCount} skipped
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-10 items-center gap-1.5 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                <RotateCcw className="size-3.5" aria-hidden />
                Retake quiz
              </button>
              <Link
                href="/lessons/le-chatelier"
                className="inline-flex h-10 items-center rounded-md border border-input px-4 text-sm text-foreground transition-colors hover:border-foreground"
              >
                Review Le Châtelier
              </Link>
              <Link href="/practice/equilibrium" className="link text-sm">
                Equilibrium archive
              </Link>
            </div>
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="section-heading">Question review</h2>
          <ol className="divide-y divide-border border-y border-border">
            {reviewItems.map(({ item, raw, wasSkipped, isCorrect }, i) => {
              const expectedText =
                item.type === "mc" && item.choices
                  ? `${item.answer}. ${item.choices[LETTERS.indexOf(String(item.answer).toUpperCase())] ?? ""}`
                  : `${item.answer}${item.answerUnit ? ` ${item.answerUnit}` : ""}`;

              return (
                <li key={item.id} className="space-y-3 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      Question {i + 1} · {item.id}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-foreground">
                      {isCorrect ? (
                        <>
                          <Check className="size-3.5" aria-hidden />
                          Correct
                        </>
                      ) : wasSkipped ? (
                        <span className="text-muted-foreground">Skipped</span>
                      ) : (
                        <>
                          <X className="size-3.5 text-muted-foreground" aria-hidden />
                          <span className="text-muted-foreground">Incorrect</span>
                        </>
                      )}
                    </span>
                  </div>
                  <div className="text-ui text-foreground">
                    <MathText>{item.question}</MathText>
                  </div>
                  <p className="text-ui-meta text-muted-foreground">
                    Your answer:{" "}
                    <span className="font-mono text-foreground">
                      {wasSkipped ? "Skipped" : raw}
                    </span>{" "}
                    · Expected:{" "}
                    <span className="font-medium text-foreground">
                      <MathText inline>{expectedText}</MathText>
                    </span>
                  </p>
                  <div className="border-l-2 border-input pl-3.5 text-ui-meta text-muted-foreground">
                    <MathText>{item.solution}</MathText>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <header className="border-b border-border pb-8">
        <h1 className="page-title">Equilibrium mastery quiz</h1>
        <p className="mt-2 text-ui text-muted-foreground">
          Test K, Q, ICE tables, and Le Châtelier reasoning without hints. Progress saves
          automatically if you leave or refresh.
        </p>

        {resumedBanner && (
          <div
            role="status"
            className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-input bg-muted/40 px-4 py-3 text-ui-meta text-foreground"
          >
            <span>
              Resumed your saved quiz ({completedCount} of {total} completed).
            </span>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-xs text-foreground transition-colors hover:border-foreground"
            >
              <RotateCcw className="size-3" aria-hidden />
              Restart
            </button>
          </div>
        )}

        <div className="mt-6 space-y-2">
          <div className="flex items-baseline justify-between font-mono text-xs tabular-nums text-muted-foreground">
            <span>
              Question {idx + 1} of {total}
            </span>
            <span>
              {completedCount} of {total} completed ({percent}%)
            </span>
          </div>
          <div
            className="h-1.5 w-full bg-border"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Quiz completion"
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

        {isCurrentSkipped && !response.trim() && (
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
              const selected = response === letter;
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
                      name={`eq-quiz-${q.id}`}
                      checked={selected}
                      onChange={() => updateAnswer(letter)}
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
            <label htmlFor="eq-quiz-num" className="block text-sm font-medium text-foreground">
              Your answer{q.answerUnit ? ` (${q.answerUnit})` : ""}
            </label>
            <input
              id="eq-quiz-num"
              type="text"
              inputMode="decimal"
              className="ui-input mt-2 w-full max-w-sm font-mono tabular-nums"
              value={response}
              onChange={(e) => updateAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && response.trim()) {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder={q.answerUnit ? `e.g. 0.30 or 0.30 ${q.answerUnit}` : "Enter value"}
              aria-invalid={Boolean(formatError)}
              aria-describedby={formatError ? "eq-quiz-num-error" : undefined}
            />
            {formatError && (
              <p id="eq-quiz-num-error" role="alert" className="mt-2 text-ui-meta text-foreground">
                {formatError}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={idx === 0}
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
              disabled={!response.trim()}
              onClick={submit}
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
            >
              {idx + 1 === total ? "Finish quiz" : "Next question"}
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}