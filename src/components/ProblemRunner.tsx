"use client";

import { useState } from "react";
import type { Problem } from "@/lib/types";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { MathText } from "@/components/MathText";
import { problemTitle } from "@/lib/problem-display";
import { useProgress } from "@/components/ProgressProvider";

type Props = {
  problem: Problem;
  showMeta?: boolean;
  /** Inside a server-rendered disclosure: no extra card chrome, no duplicate id. */
  embedded?: boolean;
};

export function ProblemRunner({ problem, showMeta = true, embedded = false }: Props) {
  const { progress, recordProblemAttempt, toggleBookmark, markSolutionViewed } = useProgress();
  const attempt = progress.problemAttempts[problem.id];
  const bookmarked = progress.bookmarks.includes(problem.id);

  const [mc, setMc] = useState("");
  const [numeric, setNumeric] = useState("");
  const [hintIndex, setHintIndex] = useState(-1);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [status, setStatus] = useState<"idle" | "correct" | "incorrect">("idle");

  function submit() {
    let correct = false;
    let fb = "";
    if (problem.type === "mc") {
      correct = gradeMcAnswer(mc, String(problem.answer));
      fb = correct ? "Correct." : "Incorrect. Review the solution and common mistakes.";
    } else {
      const g = gradeNumericAnswer(numeric, Number(problem.answer), {
        tolerance: problem.tolerance,
        answerUnit: problem.answerUnit,
        requireUnit: problem.requireUnit,
      });
      correct = g.correct;
      fb = g.feedback;
    }
    setStatus(correct ? "correct" : "incorrect");
    setFeedback(fb);
    recordProblemAttempt(problem.id, correct);
  }

  const letters = "ABCDEFGHIJ";

  return (
    <article
      id={embedded ? undefined : problem.id}
      className={
        embedded
          ? "scroll-mt-28"
          : `scroll-mt-28 rounded-md border bg-card p-5 ${
              status === "correct"
                ? "border-foreground/50"
                : status === "incorrect"
                  ? "border-muted-foreground/40"
                  : attempt?.solutionViewed
                    ? "border-primary/30"
                    : "border-border"
            }`
      }
    >
      {showMeta && (
        <>
        <p className="mb-2 text-sm font-medium text-foreground">{problemTitle(problem)}</p>
        <div className="mb-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="rounded bg-muted px-2 py-0.5">{problem.topic}</span>
          <span>Difficulty {problem.difficulty}/5</span>
          <span>{problem.examFocus}</span>
          {attempt && (
            <span>
              Attempts: {attempt.attempts} · Last{" "}
              {attempt.lastCorrect ? "correct" : "incorrect"}
            </span>
          )}
        </div>
        </>
      )}
      <div className="mb-4 text-foreground">
        <MathText>{problem.question}</MathText>
      </div>

      {problem.type === "mc" && problem.choices && (
        <ul className="mb-4 space-y-2" role="radiogroup" aria-label="Answer choices">
          {problem.choices.map((choice, i) => {
            const letter = letters[i];
            return (
              <li key={letter}>
                <label className="flex cursor-pointer gap-2 rounded px-2 py-1 hover:bg-muted">
                  <input
                    type="radio"
                    name={`mc-${problem.id}`}
                    value={letter}
                    checked={mc === letter}
                    onChange={() => setMc(letter)}
                  />
                  <span>
                    <span className="font-medium">{letter}.</span>{" "}
                    <MathText inline>{choice}</MathText>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}

      {problem.type === "numeric" && (
        <div className="mb-4">
          <label className="block text-sm text-muted-foreground" htmlFor={`num-${problem.id}`}>
            Your answer{problem.answerUnit ? ` (include unit: ${problem.answerUnit})` : ""}
          </label>
          <input
            id={`num-${problem.id}`}
            type="text"
            inputMode="decimal"
            value={numeric}
            onChange={(e) => setNumeric(e.target.value)}
            className="mt-1 w-full max-w-xs rounded border border-input px-3 py-2 text-sm"
            placeholder={problem.answerUnit ? `e.g. 1.6 ${problem.answerUnit}` : "e.g. 64"}
          />
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={submit}
          className="rounded bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Check answer
        </button>
        <button
          type="button"
          onClick={() => setHintIndex((h) => Math.min(h + 1, problem.hints.length - 1))}
          disabled={hintIndex >= problem.hints.length - 1}
          className="rounded border border-input px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50"
        >
          Hint
        </button>
        <button
          type="button"
          onClick={() => {
            setShowSolution((s) => {
              const next = !s;
              if (next) markSolutionViewed(problem.id);
              return next;
            });
          }}
          className="rounded border border-input px-3 py-1.5 text-sm hover:bg-muted"
        >
          {showSolution ? "Hide solution" : "Show solution"}
        </button>
        <button
          type="button"
          onClick={() => toggleBookmark(problem.id)}
          className="rounded border border-input px-3 py-1.5 text-sm hover:bg-muted"
        >
          {bookmarked ? "Bookmarked" : "Bookmark"}
        </button>
      </div>

      {hintIndex >= 0 && (
        <p className="mt-3 text-ui text-muted-foreground">
          <span className="font-medium">Hint {hintIndex + 1}:</span>{" "}
          <MathText inline>{problem.hints[hintIndex]}</MathText>
        </p>
      )}

      {feedback && (
        <p
          className={`mt-3 text-sm ${status === "correct" ? "text-foreground" : "text-muted-foreground"}`}
          role="status"
        >
          {feedback}
        </p>
      )}

      {showSolution && (
        <div className="mt-4 border-t border-border pt-4 text-sm">
          <p className="font-medium text-foreground">Worked solution</p>
          <MathText>{problem.solution}</MathText>
          {problem.commonWrongApproaches && (
            <>
              <p className="mt-3 font-medium text-foreground">Common wrong approaches</p>
              <MathText>{problem.commonWrongApproaches}</MathText>
            </>
          )}
        </div>
      )}
    </article>
  );
}