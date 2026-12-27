"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { ProblemRunner, type FirstResult } from "@/components/ProblemRunner";
import { practiceProblemHref, practiceProblems } from "@/lib/practice-bank";
import { difficultyLabel, subjectShortLabel } from "@/lib/labels";
import { problemTitle } from "@/lib/problem-display";
import { reviewSet } from "@/lib/review";
import type { Problem } from "@/lib/types";
import { lessonSlugForProblem } from "../../../../content/lesson-practice";

const labels = {
  correct: "Correct",
  incorrect: "Missed",
  assisted: "With help",
  skipped: "Skipped",
};

export function ReviewClient() {
  const { progress, hydrated, saveReview } = useProgress();
  const [set, setQuestions] = useState<Problem[]>([]);
  const [results, setResults] = useState<(FirstResult | "skipped")[]>([]);
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (hydrated && !set.length)
      setQuestions(
        reviewSet(
          practiceProblems,
          progress,
          progress.lastReview?.map((item) => item.id),
        ),
      );
  }, [hydrated, progress, set.length]);

  function next() {
    if (!results[index]) setResults([...results, "skipped"]);
    if (index === set.length - 1)
      saveReview(set.map((p, i) => ({ id: p.id, outcome: results[i] ?? "skipped" })));
    setIndex(index + 1);
    heading.current?.focus();
  }
  function again() {
    setQuestions(
      reviewSet(
        practiceProblems,
        progress,
        set.map((p) => p.id),
      ),
    );
    setResults([]);
    setIndex(0);
    heading.current?.focus();
  }
  const problem = set[index];
  const score = results.filter((r) => r === "correct").length;
  const done = set.length > 0 && index === set.length;
  return (
    <div className="activity-wrap">
      <Link href="/practice" className="more mb-5">
        <ArrowLeft size={16} />
        Problem bank
      </Link>
      <header className="page-intro">
        <h1 className="page-title" tabIndex={-1} ref={heading}>
          {done ? "Review your set" : "Mixed review"}
        </h1>
        <p>
          {done
            ? "The score counts first answers without help. Your progress reflects your latest attempt, including retries."
            : "Five subjects, one problem each. Missed questions come back first. Problems you solve return after longer and longer gaps, from a day to five weeks."}
        </p>
      </header>
      {!set.length && <p role="status">Preparing your questions…</p>}
      {problem && (
        <div className="activity-panel" key={problem.id}>
          <div className="activity-top">
            <span className="font-semibold text-foreground">
              Question {index + 1} of {set.length}
            </span>
            <span>
              {subjectShortLabel(problem.topic)} · {difficultyLabel(problem.difficulty)}
            </span>
          </div>
          <progress aria-label="Set progress" max={set.length} value={results.length} />
          <h2 className="subheading mb-4">{problemTitle(problem)}</h2>
          <ProblemRunner
            problem={problem}
            onFirstResult={(r) => setResults((old) => (old[index] ? old : [...old, r]))}
          />
          <div className="activity-bottom">
            <span>
              {index} of {set.length} reviewed
            </span>
            <button
              type="button"
              className={results[index] ? "action main" : "more"}
              onClick={next}
            >
              {results[index]
                ? index + 1 === set.length
                  ? "View results"
                  : "Next question"
                : "Skip question"}{" "}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
      {done && (
        <section className="activity-panel">
          <h2 className="section-heading">
            {score} of {set.length} correct on the first try
          </h2>
          <ol className="result-summary">
            {set.map((p, i) => (
              <li key={p.id}>
                <span className={results[i] === "correct" ? "success-text" : ""}>
                  {labels[results[i]]}
                </span>
                <Link className="link" href={practiceProblemHref(p.topic, p.id)}>
                  {problemTitle(p)}
                </Link>
                <Link className="more" href={"/lessons/" + lessonSlugForProblem(p.id)}>
                  Lesson <ArrowRight size={15} />
                </Link>
              </li>
            ))}
          </ol>
          <div className="flex gap-4 flex-wrap">
            <button className="action main" onClick={again}>
              <RotateCcw size={16} />
              New set
            </button>
            <Link className="action" href="/progress">
              My progress
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
