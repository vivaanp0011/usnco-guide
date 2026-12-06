"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { allProblems } from "../../../content/problems";
import { ProblemRunner } from "@/components/ProblemRunner";
import { useProgress } from "@/components/ProgressProvider";
import type { Difficulty, ExamFocus, Problem } from "@/lib/types";
import {
  parseDifficultyParam,
  problemTitle,
  shouldShowProblemPreview,
} from "@/lib/problem-display";
import {
  difficultyLabel,
  examFocusLabel,
  problemFormatLabel,
  topicLabel,
} from "@/lib/labels";
import { MathText } from "@/components/MathText";

type StatusFilter = "all" | "attempted" | "correct" | "bookmarked";

const PAGE_SIZE = 40;

const practiceOnly = allProblems.filter(
  (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
);

function topicOptions(): [string, string][] {
  const topics = new Set(practiceOnly.map((p) => p.topic));
  return [
    ["all", "All subjects"],
    ...[...topics].sort().map((t) => [t, topicLabel(t)] as [string, string]),
  ];
}

export function PracticeClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { progress } = useProgress();

  const [topic, setTopic] = useState(searchParams.get("topic") ?? "all");
  const [difficulty, setDifficulty] = useState<"all" | Difficulty>(() =>
    parseDifficultyParam(searchParams.get("difficulty")),
  );
  const [exam, setExam] = useState<"all" | ExamFocus>(
    (searchParams.get("exam") as "all" | ExamFocus) ?? "all",
  );
  const [type, setType] = useState<"all" | "mc" | "numeric">(
    (searchParams.get("type") as "all" | "mc" | "numeric") ?? "all",
  );
  const [status, setStatus] = useState<StatusFilter>(
    (searchParams.get("status") as StatusFilter) ?? "all",
  );
  const [expanded, setExpanded] = useState<string | null>(
    searchParams.get("ids")?.split(",")[0] ?? null,
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const syncUrl = useCallback(
    (next: Record<string, string>) => {
      const p = new URLSearchParams();
      Object.entries(next).forEach(([k, v]) => {
        if (v && v !== "all") p.set(k, v);
      });
      router.replace(`/practice?${p.toString()}`, { scroll: false });
    },
    [router],
  );

  useEffect(() => {
    const ids = searchParams.get("ids");
    if (ids) setExpanded(ids.split(",")[0]);
    setDifficulty(parseDifficultyParam(searchParams.get("difficulty")));
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [topic, difficulty, exam, type, status]);

  const filtered = useMemo(() => {
    const idList = searchParams.get("ids")?.split(",").filter(Boolean);
    return practiceOnly.filter((p) => {
      if (idList?.length && !idList.includes(p.id)) return false;
      if (topic !== "all" && p.topic !== topic) return false;
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (exam !== "all" && p.examFocus !== exam && p.examFocus !== "both") return false;
      if (type !== "all" && p.type !== type) return false;
      const att = progress.problemAttempts[p.id];
      if (status === "attempted" && !att) return false;
      if (status === "correct" && !att?.lastCorrect) return false;
      if (status === "bookmarked" && !progress.bookmarks.includes(p.id)) return false;
      return true;
    });
  }, [topic, difficulty, exam, type, status, progress, searchParams]);

  function resetFilters() {
    setTopic("all");
    setDifficulty("all");
    setExam("all");
    setType("all");
    setStatus("all");
    setVisibleCount(PAGE_SIZE);
    router.replace("/practice", { scroll: false });
  }

  const hasActiveFilters =
    topic !== "all" ||
    difficulty !== "all" ||
    exam !== "all" ||
    type !== "all" ||
    status !== "all" ||
    Boolean(searchParams.get("ids"));

  function updateFilter(key: string, value: string) {
    const state = {
      topic,
      difficulty: String(difficulty),
      exam,
      type,
      status,
      [key]: value,
    };
    if (key === "topic") setTopic(value);
    if (key === "difficulty")
      setDifficulty(value === "all" ? "all" : (Number(value) as Difficulty));
    if (key === "exam") setExam(value as typeof exam);
    if (key === "type") setType(value as typeof type);
    if (key === "status") setStatus(value as typeof status);
    syncUrl(state as Record<string, string>);
  }

  return (
    <div>
      <h1 className="page-title">Practice</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        {practiceOnly.length} problems with hints, grading where applicable, and worked solutions.{" "}
        <Link href="/quiz/equilibrium" className="link">
          Equilibrium quiz
        </Link>
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <FilterSelect
          label="Subject"
          value={topic}
          onChange={(v) => updateFilter("topic", v)}
          options={topicOptions()}
        />
        <FilterSelect
          label="Difficulty"
          value={String(difficulty)}
          onChange={(v) => updateFilter("difficulty", v)}
          options={[
            ["all", "All"],
            ["1", difficultyLabel(1)],
            ["2", difficultyLabel(2)],
            ["3", difficultyLabel(3)],
            ["4", difficultyLabel(4)],
            ["5", difficultyLabel(5)],
          ]}
        />
        <FilterSelect
          label="Exam focus"
          value={exam}
          onChange={(v) => updateFilter("exam", v)}
          options={[
            ["all", "All"],
            ["local", examFocusLabel("local")],
            ["national", examFocusLabel("national")],
            ["both", examFocusLabel("both")],
            ["foundations", examFocusLabel("foundations")],
          ]}
        />
        <FilterSelect
          label="Format"
          value={type}
          onChange={(v) => updateFilter("type", v)}
          options={[
            ["all", "All"],
            ["mc", problemFormatLabel("mc")],
            ["numeric", problemFormatLabel("numeric")],
          ]}
        />
        <FilterSelect
          label="Status"
          value={status}
          onChange={(v) => updateFilter("status", v)}
          options={[
            ["all", "All"],
            ["attempted", "Attempted"],
            ["correct", "Solved"],
            ["bookmarked", "Bookmarked"],
          ]}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-ui">
        <p className="text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {filtered.length === 0 ? 0 : Math.min(visibleCount, filtered.length)}
          </span>{" "}
          of <span className="font-medium text-foreground">{filtered.length}</span>
          {filtered.length !== practiceOnly.length && (
            <span> ({practiceOnly.length} in full bank)</span>
          )}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-md border border-input px-3 py-1.5 text-ui hover:bg-muted"
          >
            Reset filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-md border border-dashed border-input p-6 text-center text-muted-foreground">
          No problems match these filters.
        </p>
      ) : (
        <>
          <ul className="mt-4 divide-y divide-border rounded-md border border-border">
            {filtered.slice(0, visibleCount).map((p) => (
              <ProblemRow
                key={p.id}
                problem={p}
                open={expanded === p.id}
                onToggle={() => setExpanded((e) => (e === p.id ? null : p.id))}
                progress={progress}
              />
            ))}
          </ul>
          {visibleCount < filtered.length && (
            <button
              type="button"
              className="mt-4 w-full rounded-md border border-border bg-muted/40 px-4 py-2.5 text-ui font-medium hover:bg-muted"
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            >
              Load more ({filtered.length - visibleCount} remaining)
            </button>
          )}
        </>
      )}
    </div>
  );
}

function ProblemRow({
  problem,
  open,
  onToggle,
  progress,
}: {
  problem: Problem;
  open: boolean;
  onToggle: () => void;
  progress: ReturnType<typeof useProgress>["progress"];
}) {
  const att = progress.problemAttempts[problem.id];
  const bookmarked = progress.bookmarks.includes(problem.id);
  let statusLabel = "Not attempted";
  if (att?.lastCorrect) statusLabel = "Solved";
  else if (att) statusLabel = "Attempted";
  if (att?.solutionViewed && !att?.lastCorrect) statusLabel = "Solution viewed";

  const heading = problemTitle(problem);
  const showPreview = !open && shouldShowProblemPreview(problem);

  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-muted/40"
        aria-expanded={open}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-ui font-medium leading-snug text-foreground">{heading}</span>
          {showPreview && (
            <div className="math-preview mt-1 line-clamp-2 text-ui-meta leading-relaxed text-muted-foreground">
              <MathText inline>{problem.question}</MathText>
            </div>
          )}
          <span className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-ui-meta text-muted-foreground">
            <span>{topicLabel(problem.topic)}</span>
            <span aria-hidden>·</span>
            <span>{difficultyLabel(problem.difficulty)}</span>
            <span aria-hidden>·</span>
            <span>{problemFormatLabel(problem.type)}</span>
            <span aria-hidden>·</span>
            <span
              className={
                statusLabel === "Solved"
                  ? "text-emerald-800 dark:text-emerald-400"
                  : statusLabel === "Attempted"
                    ? "text-amber-900 dark:text-amber-300"
                    : ""
              }
            >
              {statusLabel}
            </span>
            {bookmarked && <span>· Bookmarked</span>}
          </span>
        </span>
        <span className="shrink-0 text-ui-meta text-muted-foreground">{open ? "Close" : "Open"}</span>
      </button>
      {open && (
        <div className="border-t border-border bg-muted/20 px-4 pb-4 pt-3">
          <ProblemRunner problem={problem} showMeta={false} />
        </div>
      )}
    </li>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="block text-ui">
      <span className="text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="ui-input mt-1 w-full py-1.5"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}