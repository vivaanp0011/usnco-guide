"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Check, Eye, EyeOff, Flag, Lightbulb, X } from "lucide-react";
import { getLessonBySlug } from "../../content/curriculum";
import { lessonSlugForProblem } from "../../content/lesson-practice";
import type { Problem } from "@/lib/types";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { MathText } from "@/components/MathText";
import { problemTitle } from "@/lib/problem-display";
import { useProgress } from "@/components/ProgressProvider";
import { difficultyLabel, examFocusLabel, topicLabel } from "@/lib/labels";
import { site } from "../../content/site";
import { cn } from "@/lib/utils";

type Props = {
  problem: Problem;
  showMeta?: boolean;
  embedded?: boolean;
};

const LETTERS = "ABCDEFGHIJ";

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

  const hasAnswer = problem.type === "mc" ? mc.length > 0 : numeric.trim().length > 0;
  const relatedLessonSlug = lessonSlugForProblem(problem.id);
  const relatedLesson = relatedLessonSlug ? getLessonBySlug(relatedLessonSlug) : undefined;
  const reportUrl = `${site.githubUrl}/issues/new?title=${encodeURIComponent(
    `Problem mistake: ${problem.id}`,
  )}&body=${encodeURIComponent(
    `Problem ID: ${problem.id}\nTitle: ${problemTitle(problem)}\n\nWhat looks incorrect?\n`,
  )}`;

  const attemptStatusText = attempt
    ? attempt.lastCorrect
      ? attempt.solutionViewed
        ? "solved with help"
        : "solved"
      : attempt.attempts > 0
        ? "attempted"
        : attempt.solutionViewed
          ? "solution viewed"
          : null
    : null;

  function submit() {
    if (!hasAnswer) return;
    let correct = false;
    let fb = "";
    if (problem.type === "mc") {
      correct = gradeMcAnswer(mc, String(problem.answer));
      fb = correct
        ? "Correct. Compare your steps with the worked solution if you want to verify."
        : "Incorrect. Try a hint or open the worked solution and common mistakes.";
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

  return (
    <article
      id={embedded ? undefined : problem.id}
      className={embedded ? "scroll-mt-24" : "scroll-mt-24 border-y border-border py-6"}
    >
      {showMeta && (
        <header className="mb-5 border-b border-border pb-3">
          <p className="font-[family-name:var(--font-display)] text-lg font-medium text-foreground">
            {problemTitle(problem)}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-ui-meta text-muted-foreground">
            <span>{topicLabel(problem.topic)}</span>
            <span aria-hidden>·</span>
            <span>{difficultyLabel(problem.difficulty)}</span>
            <span aria-hidden>·</span>
            <span>{examFocusLabel(problem.examFocus)}</span>
            {attempt && attemptStatusText ? (
              <>
                <span aria-hidden>·</span>
                <span className="font-mono tabular-nums">
                  {attempt.attempts > 0
                    ? `${attempt.attempts} attempt${attempt.attempts === 1 ? "" : "s"} (${attemptStatusText})`
                    : attemptStatusText}
                </span>
              </>
            ) : null}
          </p>
        </header>
      )}

      <div className="mb-4 text-prose text-foreground">
        <MathText>{problem.question}</MathText>
      </div>
      {relatedLesson ? (
        <p className="mb-6 text-ui-meta text-muted-foreground">
          <Link href={`/lessons/${relatedLesson.slug}`} className="link">
            Lesson: {relatedLesson.title}
          </Link>
        </p>
      ) : (
        <div className="mb-6" />
      )}

      {problem.type === "mc" && problem.choices && (
        <ul
          className="mb-6 divide-y divide-border border-y border-border"
          role="radiogroup"
          aria-label="Answer choices"
        >
          {problem.choices.map((choice, i) => {
            const letter = LETTERS[i];
            const selected = mc === letter;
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
                    name={`mc-${problem.id}`}
                    value={letter}
                    checked={selected}
                    onChange={() => {
                      setMc(letter);
                      setStatus("idle");
                      setFeedback(null);
                    }}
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
                    <MathText inline>{choice}</MathText>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}

      {problem.type === "numeric" && (
        <div className="mb-6">
          <label
            className="block text-sm font-medium text-foreground"
            htmlFor={`num-${problem.id}`}
          >
            Your answer{problem.answerUnit ? ` (unit: ${problem.answerUnit})` : ""}
          </label>
          <input
            id={`num-${problem.id}`}
            type="text"
            inputMode="decimal"
            value={numeric}
            onChange={(e) => {
              setNumeric(e.target.value);
              setStatus("idle");
              setFeedback(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && hasAnswer) {
                e.preventDefault();
                submit();
              }
            }}
            className="ui-input mt-2 w-full max-w-sm font-mono tabular-nums"
            placeholder={problem.answerUnit ? `e.g. 1.6 ${problem.answerUnit}` : "e.g. 64"}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={submit}
            disabled={!hasAnswer}
            className="inline-flex h-10 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
          >
            Check answer
          </button>

          {problem.hints.length > 0 && (
            <button
              type="button"
              onClick={() => setHintIndex((h) => Math.min(h + 1, problem.hints.length - 1))}
              disabled={hintIndex >= problem.hints.length - 1}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-input px-3.5 text-sm text-foreground transition-colors duration-150 hover:border-foreground disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Lightbulb className="size-3.5" aria-hidden />
              {hintIndex < 0
                ? "Hint"
                : hintIndex + 1 < problem.hints.length
                  ? `Hint ${hintIndex + 1}/${problem.hints.length}`
                  : "All hints"}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowSolution((s) => {
                const next = !s;
                if (next) markSolutionViewed(problem.id);
                return next;
              });
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-input px-3.5 text-sm text-foreground transition-colors duration-150 hover:border-foreground"
          >
            {showSolution ? (
              <>
                <EyeOff className="size-3.5" aria-hidden />
                Hide solution
              </>
            ) : (
              <>
                <Eye className="size-3.5" aria-hidden />
                Show solution
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(problem.id)}
            aria-pressed={bookmarked}
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-md border px-3.5 text-sm transition-colors duration-150",
              bookmarked
                ? "border-foreground bg-foreground text-background"
                : "border-input text-foreground hover:border-foreground",
            )}
          >
            {bookmarked ? (
              <>
                <BookmarkCheck className="size-3.5" aria-hidden />
                Saved
              </>
            ) : (
              <>
                <Bookmark className="size-3.5" aria-hidden />
                Save
              </>
            )}
          </button>
        </div>

        <a
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-ui-meta text-muted-foreground transition-colors hover:text-foreground"
        >
          <Flag className="size-3.5" aria-hidden />
          Report a mistake
        </a>
      </div>

      {hintIndex >= 0 && (
        <div className="mt-5 space-y-2 border-y border-border bg-muted/40 px-4 py-3 text-ui text-foreground">
          {problem.hints.slice(0, hintIndex + 1).map((hint, idx) => (
            <p key={idx}>
              <span className="font-mono text-xs font-medium text-muted-foreground">
                HINT {idx + 1} ·{" "}
              </span>
              <MathText inline>{hint}</MathText>
            </p>
          ))}
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className={cn(
            "mt-5 flex items-start gap-2.5 border px-4 py-3 text-ui",
            status === "correct"
              ? "border-foreground bg-muted/50 text-foreground"
              : "border-dashed border-muted-foreground text-muted-foreground",
          )}
        >
          {status === "correct" ? (
            <Check className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
          ) : (
            <X className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
          )}
          <span>
            {feedback}
            {status === "correct" && attempt?.solutionViewed ? (
              <span className="ml-1.5 font-mono text-xs text-muted-foreground">
                (Recorded as solved with help.)
              </span>
            ) : null}
          </span>
        </div>
      )}

      {showSolution && (
        <div className="mt-6 border-t border-border pt-5 text-ui">
          <p className="font-[family-name:var(--font-display)] text-base font-medium text-foreground">
            Worked solution
          </p>
          <div className="mt-3 text-foreground/95">
            <MathText>{problem.solution}</MathText>
          </div>
          {problem.commonWrongApproaches && (
            <div className="mt-5 border-t border-border pt-4">
              <p className="font-[family-name:var(--font-display)] text-sm font-medium text-foreground">
                Common mistakes
              </p>
              <div className="mt-2 text-muted-foreground">
                <MathText>{problem.commonWrongApproaches}</MathText>
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}