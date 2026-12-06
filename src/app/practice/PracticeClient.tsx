"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { allProblems } from "../../../content/problems";
import { ProblemRunner } from "@/components/ProblemRunner";
import { useProgress } from "@/components/ProgressProvider";
import type { Difficulty, ExamFocus, Problem } from "@/lib/types";
import { parseDifficultyParam, problemTitle } from "@/lib/problem-display";
import { MathText } from "@/components/MathText";
type StatusFilter = "all" | "attempted" | "correct" | "bookmarked";

const PAGE_SIZE = 40;

const practiceOnly = allProblems.filter(
  (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
);

function topicOptions(): [string, string][] {
  const topics = new Set(practiceOnly.map((p) => p.topic));
  return [["all", "All topics"], ...[...topics].sort().map((t) => [t, t] as [string, string])];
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
      <h1 className="text-2xl font-semibold">Practice</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {practiceOnly.length} problems with progressive hints, numeric grading where applicable, and
        worked solutions. Expand a row to work a single problem.{" "}
        <Link href="/quiz/equilibrium" className="link">
          Equilibrium quiz
        </Link>
        .
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <FilterSelect
          label="Topic"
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
            ["1", "1"],
            ["2", "2"],
            ["3", "3"],
            ["4", "4"],
            ["5", "5"],
          ]}
        />
        <FilterSelect
          label="Exam focus"
          value={exam}
          onChange={(v) => updateFilter("exam", v)}
          options={[
            ["all", "All"],
            ["local", "Local"],
            ["national", "National"],
            ["both", "Both"],
          ]}
        />
        <FilterSelect
          label="Format"
          value={type}
          onChange={(v) => updateFilter("type", v)}
          options={[
            ["all", "All"],
            ["mc", "Multiple choice"],
            ["numeric", "Numerical"],
          ]}
        />
        <FilterSelect
          label="Status"
          value={status}
          onChange={(v) => updateFilter("status", v)}
          options={[
            ["all", "All"],
            ["attempted", "Attempted"],
            ["correct", "Last correct"],
            ["bookmarked", "Bookmarked"],
          ]}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {filtered.length === 0 ? 0 : Math.min(visibleCount, filtered.length)}
          </span>{" "}
          of{" "}
          <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          {filtered.length === practiceOnly.length
            ? `(full bank ${practiceOnly.length})`
            : `(${practiceOnly.length} total in bank)`}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-md border border-input px-3 py-1.5 text-sm hover:bg-muted"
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
          <ul className="mt-4 space-y-2">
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
              className="mt-4 w-full rounded-md border border-border bg-muted/40 px-4 py-2.5 text-sm font-medium hover:bg-muted"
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

  return (
    <li className="rounded-md border border-border bg-card">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-muted/50"
        aria-expanded={open}
      >
        <span className="shrink-0 font-mono text-xs text-muted-foreground">{problem.id}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium leading-snug text-foreground">{heading}</span>
          {!open && (
            <div className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              <MathText inline>{problem.question}</MathText>
            </div>
          )}
          <span className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span>{problem.topic}</span>
            <span>·</span>
            <span>D{problem.difficulty}</span>
            <span>·</span>
            <span>{problem.type === "mc" ? "MC" : "Numeric"}</span>
            <span>·</span>
            <span
              className={
                statusLabel === "Solved"
                  ? "text-emerald-700 dark:text-emerald-400"
                  : statusLabel === "Attempted"
                    ? "text-amber-800 dark:text-amber-300"
                    : ""
              }
            >
              {statusLabel}
            </span>
            {bookmarked && <span>· bookmarked</span>}
          </span>
        </span>
        <span className="text-xs text-muted-foreground">{open ? "Close" : "Open"}</span>
      </button>
      {open && (
        <div className="border-t border-border px-2 pb-4 pt-2">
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
    <label className="block text-sm">
      <span className="text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-input bg-card px-2 py-1.5"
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