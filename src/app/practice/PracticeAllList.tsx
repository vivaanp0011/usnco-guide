"use client";

import { useEffect, useMemo } from "react";
import { practiceTopicSummaries, problemsForTopic } from "@/lib/practice-bank";
import { problemTitle } from "@/lib/problem-display";
import { useProgress } from "@/components/ProgressProvider";
import type { Difficulty, ExamFocus, Problem } from "@/lib/types";
import { ProblemDisclosure } from "./ProblemDisclosure";

export type PracticeFilters = {
  difficulty: "all" | Difficulty;
  exam: "all" | ExamFocus;
  type: "all" | "mc" | "numeric";
  status: "all" | "attempted" | "correct" | "bookmarked";
  ids: string[];
};

function matchesProblem(
  problem: Problem,
  filters: PracticeFilters,
  progress: ReturnType<typeof useProgress>["progress"],
): boolean {
  if (filters.ids.length > 0 && !filters.ids.includes(problem.id)) {
    return false;
  }
  if (filters.difficulty !== "all" && problem.difficulty !== filters.difficulty) {
    return false;
  }
  if (filters.exam !== "all") {
    if (filters.exam === "local" || filters.exam === "national") {
      if (problem.examFocus !== filters.exam && problem.examFocus !== "both") return false;
    } else if (problem.examFocus !== filters.exam) {
      return false;
    }
  }
  if (filters.type !== "all" && problem.type !== filters.type) {
    return false;
  }
  const attempt = progress.problemAttempts[problem.id];
  if (filters.status === "attempted" && !(attempt && attempt.attempts > 0)) return false;
  if (filters.status === "correct" && !attempt?.lastCorrect) return false;
  if (filters.status === "bookmarked" && !progress.bookmarks.includes(problem.id)) return false;
  return true;
}

export default function PracticeAllList({
  filters,
  onCountChange,
}: {
  filters: PracticeFilters;
  onCountChange: (count: number) => void;
}) {
  const { progress, hydrated } = useProgress();
  const { topics } = useMemo(() => practiceTopicSummaries(), []);

  const grouped = useMemo(() => {
    return topics
      .map((topic) => {
        const matched = problemsForTopic(topic.id).filter((problem) =>
          filters.status !== "all" && !hydrated
            ? false
            : matchesProblem(problem, filters, progress),
        );
        return { topic, problems: matched };
      })
      .filter((group) => group.problems.length > 0);
  }, [topics, filters, progress, hydrated]);

  const totalVisible = useMemo(
    () => grouped.reduce((sum, group) => sum + group.problems.length, 0),
    [grouped],
  );

  useEffect(() => {
    if (filters.status !== "all" && !hydrated) return;
    onCountChange(totalVisible);
  }, [totalVisible, filters.status, hydrated, onCountChange]);

  useEffect(() => {
    const openTarget = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const target = document.getElementById(hash);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView();
      }
    };
    openTarget();
    window.addEventListener("hashchange", openTarget);
    return () => window.removeEventListener("hashchange", openTarget);
  }, [grouped]);

  if (grouped.length === 0) return null;

  return (
    <div id="practice-problem-list">
      {grouped.map(({ topic, problems }) => (
        <section
          key={topic.id}
          data-topic-group
          className="mt-10"
          aria-labelledby={`practice-${topic.id}`}
        >
          <h2 id={`practice-${topic.id}`} className="section-heading">
            {topic.label}
          </h2>
          {topic.description ? (
            <p className="mt-1 text-ui text-muted-foreground">{topic.description}</p>
          ) : null}
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {problems.map((problem) => (
              <li
                key={problem.id}
                data-problem
                data-id={problem.id}
                data-difficulty={problem.difficulty}
                data-exam={problem.examFocus}
                data-type={problem.type}
              >
                <ProblemDisclosure problem={problem} title={problemTitle(problem)} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
