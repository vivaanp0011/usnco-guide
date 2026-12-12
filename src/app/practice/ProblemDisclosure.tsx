"use client";

import { useState } from "react";
import { Bookmark, CheckCircle2, ChevronDown, Circle, RotateCcw } from "lucide-react";
import { ProblemRunner } from "@/components/ProblemRunner";
import { useProgress } from "@/components/ProgressProvider";
import { difficultyLabel, difficultyTitle, examFocusLabel, problemFormatLabel } from "@/lib/labels";
import type { Problem } from "@/lib/types";

export function ProblemDisclosure({
  problem,
  title,
  onOpenChange,
}: {
  problem: Problem;
  title: string;
  onOpenChange?: (id: string, open: boolean) => void;
}) {
  const [visited, setVisited] = useState(false);
  const { progress } = useProgress();
  const attempt = progress.problemAttempts[problem.id];
  const saved = progress.bookmarks.includes(problem.id);
  const status = attempt?.lastCorrect
    ? attempt.solutionViewed
      ? "Solved with help"
      : "Solved"
    : attempt?.attempts
      ? "Try again"
      : attempt?.solutionViewed
        ? "Solution viewed"
        : "";
  const Icon = attempt?.lastCorrect ? CheckCircle2 : attempt ? RotateCcw : Circle;
  return (
    <details
      id={problem.id}
      className="problem-details"
      onToggle={(e) => {
        if (e.currentTarget.open) setVisited(true);
        onOpenChange?.(problem.id, e.currentTarget.open);
      }}
    >
      <summary>
        <Icon size={18} className={attempt?.lastCorrect ? "solved" : ""} />
        <span className="statement">
          <strong>{title}</strong>
          <span className="problem-meta">
            <span className="problem-id">{problem.id}</span>
            <span
              className={"level level-" + problem.difficulty}
              title={difficultyTitle(problem.difficulty)}
            >
              {difficultyLabel(problem.difficulty)}
            </span>
            <span>{examFocusLabel(problem.examFocus)}</span>
            <span>{problemFormatLabel(problem.type)}</span>
            {status && <span className={attempt?.lastCorrect ? "solved" : ""}>{status}</span>}
          </span>
        </span>
        {saved && (
          <span className="text-primary">
            <Bookmark size={16} fill="currentColor" />
            <span className="sr-only">Saved</span>
          </span>
        )}
        <ChevronDown className="expander" aria-hidden size={17} />
      </summary>
      {visited && <ProblemRunner problem={problem} />}
    </details>
  );
}
