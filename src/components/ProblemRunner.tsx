"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Table2,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Eye,
  EyeOff,
  Flag,
  Lightbulb,
  Link2,
  RotateCcw,
} from "lucide-react";
import { getLessonBySlug } from "../../content/curriculum";
import { lessonSlugForProblem } from "../../content/lesson-practice";
import { site } from "../../content/site";
import type { Problem } from "@/lib/types";
import { gradeProblem, type NumericGradeResult } from "@/lib/grading";
import { useProgress } from "./ProgressProvider";
import { MathText } from "./MathText";
import { ProblemFields, ProblemSolution } from "./ProblemFields";

export type FirstResult = "correct" | "incorrect" | "assisted";

export function ProblemRunner({
  problem,
  onFirstResult,
}: {
  problem: Problem;
  onFirstResult?: (result: FirstResult) => void;
}) {
  const { progress, recordProblemAttempt, toggleBookmark, markSolutionViewed } = useProgress();
  const saved = progress.bookmarks.includes(problem.id);
  const lesson = getLessonBySlug(lessonSlugForProblem(problem.id) ?? "");
  const [value, setValue] = useState("");
  const [hints, setHints] = useState(0);
  const [result, setResult] = useState<NumericGradeResult>();
  const [show, setShow] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState<"ok" | "manual">();
  const href = "/practice/" + problem.topic + "#" + problem.id;
  const report =
    site.githubUrl + "/issues/new?title=" + encodeURIComponent("Problem feedback · " + problem.id);

  function recordFirst(outcome: FirstResult) {
    if (!started) {
      setStarted(true);
      onFirstResult?.(outcome);
    }
  }

  function check() {
    if (!value.trim() || result) return;
    const grade = gradeProblem(problem, value);
    setResult(grade);
    if (grade.invalidFormat) return;
    recordFirst(assisted ? "assisted" : grade.correct ? "correct" : "incorrect");
    recordProblemAttempt(problem.id, grade.correct, assisted);
    if (grade.correct) setShow(true);
  }

  function reveal() {
    if (!show && !result?.correct) {
      recordFirst("assisted");
      setAssisted(true);
      markSolutionViewed(problem.id);
    }
    setShow(!show);
  }

  function retry() {
    setValue("");
    setShow(false);
    setHints(0);
    setResult(undefined);
    // Keep assistance on this attempt until the next independent visit.
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.origin).href);
      setCopied("ok");
    } catch {
      setCopied("manual");
    }
  }

  return (
    <div className="problem-runner">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
      >
        <ProblemFields
          problem={problem}
          value={value}
          locked={result?.correct}
          setValue={(v) => {
            setValue(v);
            setResult(undefined);
          }}
        />
        <div className="problem-actions">
          {result?.correct ? (
            <button className="action" type="button" onClick={retry}>
              <RotateCcw size={16} />
              Try again
            </button>
          ) : (
            <button className="action main" type="submit" disabled={!value.trim() || !!result}>
              Check answer
            </button>
          )}
          {hints < problem.hints.length && !result?.correct && !show && (
            <button
              type="button"
              className="action"
              onClick={() => {
                setHints(hints + 1);
                setAssisted(true);
              }}
            >
              <Lightbulb size={16} />
              {hints ? "Next hint" : "Hint"}
            </button>
          )}
          <button className="action" type="button" onClick={reveal} aria-expanded={show}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
            {show ? "Hide solution" : "Show solution"}
          </button>
          <button
            className="action save-action"
            type="button"
            aria-pressed={saved}
            onClick={() => toggleBookmark(problem.id)}
          >
            {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </form>
      <div role="status">
        {result && (
          <div className={"check-feedback " + (result.correct ? "right" : "again")}>
            {result.correct ? <CheckCircle2 size={18} /> : <CircleHelp size={18} />}
            <p>
              {result.invalidFormat
                ? result.feedback
                : result.correct
                  ? assisted
                    ? "Correct with help. Try it again in a later session without hints."
                    : "Correct. Compare your reasoning below."
                  : show
                    ? "That answer didn’t match. Compare your steps with the solution."
                    : "Try again. Change your answer or use " +
                      (hints < problem.hints.length ? "a hint." : "the worked solution.")}
            </p>
          </div>
        )}
      </div>
      <div aria-live="polite">
        {hints > 0 && !show && !result?.correct && (
          <ol className="hint-list">
            {problem.hints.slice(0, hints).map((hint, i) => (
              <li key={i}>
                <strong>Hint {i + 1}</strong> <MathText inline>{hint}</MathText>
              </li>
            ))}
          </ol>
        )}
      </div>
      {show && <ProblemSolution problem={problem} />}
      <div className="problem-tools">
        {lesson && (
          <Link href={"/lessons/" + lesson.slug} className="related-lesson">
            <BookOpen size={15} />
            {lesson.title}
          </Link>
        )}
        <a href="/reference" target="_blank" rel="noreferrer">
          <Table2 size={15} />
          Reference<span className="sr-only"> in a new tab</span>
        </a>
        {copied === "manual" ? (
          <a href={href} className="link">
            Problem link
          </a>
        ) : (
          <button type="button" onClick={copyLink}>
            <Link2 size={15} />
            {copied ? "Copied" : "Copy link"}
          </button>
        )}
        <a href={report} target="_blank" rel="noreferrer">
          <Flag size={14} />
          Report a mistake
        </a>
      </div>
    </div>
  );
}
