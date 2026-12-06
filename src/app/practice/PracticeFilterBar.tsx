"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { parseDifficultyParam } from "@/lib/problem-display";
import {
  difficultyLabel,
  examFocusLabel,
  problemFormatLabel,
} from "@/lib/labels";
import type { Difficulty, ExamFocus } from "@/lib/types";

type StatusFilter = "all" | "attempted" | "correct" | "bookmarked";

type Filters = {
  difficulty: "all" | Difficulty;
  exam: "all" | ExamFocus;
  type: "all" | "mc" | "numeric";
  status: StatusFilter;
};

const defaultFilters: Filters = {
  difficulty: "all",
  exam: "all",
  type: "all",
  status: "all",
};

function readFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const exam = params.get("exam");
  const type = params.get("type");
  const status = params.get("status");
  const exams = new Set(["all", "local", "national", "both", "foundations"]);
  const types = new Set(["all", "mc", "numeric"]);
  const statuses = new Set(["all", "attempted", "correct", "bookmarked"]);
  return {
    difficulty: parseDifficultyParam(params.get("difficulty")),
    exam: exams.has(exam ?? "") ? (exam as Filters["exam"]) : "all",
    type: types.has(type ?? "") ? (type as Filters["type"]) : "all",
    status: statuses.has(status ?? "") ? (status as StatusFilter) : "all",
  };
}

function matches(
  el: HTMLElement,
  filters: Filters,
  progress: ReturnType<typeof useProgress>["progress"],
) {
  if (filters.difficulty !== "all" && el.dataset.difficulty !== String(filters.difficulty)) {
    return false;
  }
  const exam = el.dataset.exam;
  if (filters.exam !== "all" && exam !== filters.exam && exam !== "both") return false;
  if (filters.type !== "all" && el.dataset.type !== filters.type) return false;
  const id = el.dataset.id ?? "";
  const attempt = progress.problemAttempts[id];
  if (filters.status === "attempted" && !attempt) return false;
  if (filters.status === "correct" && !attempt?.lastCorrect) return false;
  if (filters.status === "bookmarked" && !progress.bookmarks.includes(id)) return false;
  return true;
}

export function PracticeFilterBar({
  topic,
  topics,
  total,
}: {
  topic: string;
  topics: { id: string; label: string }[];
  total: number;
}) {
  const router = useRouter();
  const { progress, hydrated } = useProgress();
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState<number | null>(null);
  const openedHash = useRef(false);

  useEffect(() => {
    if (!ready) {
      setFilters(readFilters(window.location.search));
      setReady(true);
      return;
    }
    if (filters.status !== "all" && !hydrated) return;

    const root = document.getElementById("practice-problem-list");
    if (!root) return;

    let visible = 0;
    root.querySelectorAll<HTMLElement>("[data-problem]").forEach((el) => {
      const ok = matches(el, filters, progress);
      el.hidden = !ok;
      if (ok) visible += 1;
    });
    root.querySelectorAll<HTMLElement>("[data-topic-group]").forEach((group) => {
      const any = [...group.querySelectorAll<HTMLElement>("[data-problem]")].some(
        (el) => !el.hidden,
      );
      group.hidden = !any;
    });
    setShown(visible);

    const hash = window.location.hash.replace(/^#/, "");
    if (hash && !openedHash.current) {
      const target = document.getElementById(hash);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView();
        openedHash.current = true;
      }
    }

    const params = new URLSearchParams();
    if (filters.difficulty !== "all") params.set("difficulty", String(filters.difficulty));
    if (filters.exam !== "all") params.set("exam", filters.exam);
    if (filters.type !== "all") params.set("type", filters.type);
    if (filters.status !== "all") params.set("status", filters.status);
    const query = params.toString();
    const path = topic === "all" ? "/practice" : `/practice/${topic}`;
    const next = query ? `${path}?${query}` : path;
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== next) {
      window.history.replaceState(null, "", `${next}${window.location.hash}`);
    }
  }, [filters, ready, progress, hydrated, topic]);

  const active =
    filters.difficulty !== "all" ||
    filters.exam !== "all" ||
    filters.type !== "all" ||
    filters.status !== "all";

  function resetFilters() {
    setFilters(defaultFilters);
  }

  return (
    <div className="mt-10 border-y border-border py-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="block text-sm">
          <span className="text-xs text-muted-foreground">Subject</span>
          <select
            value={topic}
            onChange={(event) => {
              const value = event.target.value;
              router.push(value === "all" ? "/practice" : `/practice/${value}`);
            }}
            className="ui-input mt-1.5 w-full"
          >
            <option value="all">All subjects</option>
            {topics.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <FilterSelect
          label="Difficulty"
          value={String(filters.difficulty)}
          onChange={(value) =>
            setFilters((current) => ({
              ...current,
              difficulty: value === "all" ? "all" : (Number(value) as Difficulty),
            }))
          }
          options={[
            ["all", "All levels"],
            ["1", difficultyLabel(1)],
            ["2", difficultyLabel(2)],
            ["3", difficultyLabel(3)],
            ["4", difficultyLabel(4)],
            ["5", difficultyLabel(5)],
          ]}
        />
        <FilterSelect
          label="Exam focus"
          value={filters.exam}
          onChange={(value) =>
            setFilters((current) => ({ ...current, exam: value as Filters["exam"] }))
          }
          options={[
            ["all", "All exams"],
            ["local", examFocusLabel("local")],
            ["national", examFocusLabel("national")],
            ["both", examFocusLabel("both")],
            ["foundations", examFocusLabel("foundations")],
          ]}
        />
        <FilterSelect
          label="Format"
          value={filters.type}
          onChange={(value) =>
            setFilters((current) => ({ ...current, type: value as Filters["type"] }))
          }
          options={[
            ["all", "All formats"],
            ["mc", problemFormatLabel("mc")],
            ["numeric", problemFormatLabel("numeric")],
          ]}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(value) =>
            setFilters((current) => ({ ...current, status: value as StatusFilter }))
          }
          options={[
            ["all", "All statuses"],
            ["attempted", "Attempted"],
            ["correct", "Solved"],
            ["bookmarked", "Bookmarked"],
          ]}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-ui-meta">
        <p className="text-muted-foreground" aria-live="polite">
          Showing{" "}
          <span className="font-mono font-medium tabular-nums text-foreground">
            {shown ?? total}
          </span>{" "}
          of{" "}
          <span className="font-mono font-medium tabular-nums text-foreground">{total}</span>
        </p>
        {active ? (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-border px-3 text-xs text-foreground transition-colors hover:border-foreground"
          >
            <RotateCcw className="size-3" aria-hidden />
            Reset
          </button>
        ) : null}
      </div>

      {shown === 0 ? (
        <p className="mt-6 border border-dashed border-border p-6 text-center text-ui text-muted-foreground">
          No problems match these filters.
        </p>
      ) : null}
    </div>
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
  onChange: (value: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="block text-sm">
      <span className="text-xs text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="ui-input mt-1.5 w-full"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
