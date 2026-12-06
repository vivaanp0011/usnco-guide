"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { equilibriumQuizQuestions } from "../../../../content/problems/equilibrium-quiz";
import { MathText } from "@/components/MathText";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { useProgress } from "@/components/ProgressProvider";
import { cn } from "@/lib/utils";

const LETTERS = "ABCDEF";

export function EquilibriumQuizClient() {
  const { setQuizResult } = useProgress();
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [response, setResponse] = useState("");

  const total = equilibriumQuizQuestions.length;
  const q = equilibriumQuizQuestions[idx];
  const percent = Math.round((idx / total) * 100);

  function submit() {
    if (!response.trim()) return;
    let ok = false;
    if (q.type === "mc") ok = gradeMcAnswer(response, String(q.answer));
    else
      ok = gradeNumericAnswer(response, Number(q.answer), {
        tolerance: q.tolerance,
        answerUnit: q.answerUnit,
      }).correct;
    const newScore = ok ? score + 1 : score;
    if (idx + 1 >= total) {
      setScore(newScore);
      setQuizResult("equilibrium-mastery", newScore, total);
      setDone(true);
    } else {
      setScore(newScore);
      setIdx(idx + 1);
      setResponse("");
    }
  }

  function reset() {
    setIdx(0);
    setScore(0);
    setDone(false);
    setResponse("");
  }

  if (done) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="max-w-2xl space-y-8">
        <header className="border-b border-border pb-6">
          <h1 className="page-title">Equilibrium mastery quiz</h1>
          <p className="mt-2 text-ui text-muted-foreground">Saved to your local study progress.</p>
        </header>

        <div className="space-y-6">
          <div>
            <p className="text-ui-meta text-muted-foreground">Final score</p>
            <p className="mt-1 font-mono text-3xl font-medium tabular-nums text-foreground">
              {score} / {total} <span className="text-base text-muted-foreground">({pct}%)</span>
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
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <header className="border-b border-border pb-8">
        <h1 className="page-title">Equilibrium mastery quiz</h1>
        <p className="mt-2 text-ui text-muted-foreground">
          Test K, Q, ICE tables, and Le Châtelier reasoning without hints.
        </p>

        <div className="mt-6 space-y-2">
          <div className="flex items-baseline justify-between font-mono text-xs tabular-nums text-muted-foreground">
            <span>
              Question {idx + 1} of {total}
            </span>
            <span>
              {idx} of {total} answered ({percent}%)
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
                      onChange={() => setResponse(letter)}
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
              onChange={(e) => setResponse(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && response.trim()) {
                  e.preventDefault();
                  submit();
                }
              }}
              placeholder="Enter value"
            />
          </div>
        )}

        <div className="mt-8 flex justify-end">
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
  );
}