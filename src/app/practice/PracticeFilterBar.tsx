"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { parseDifficultyParam } from "@/lib/problem-display";
import {
  difficultyLabel,
  examFocusLabel,
  problemFormatLabel,
} from "@/lib/labels";
import type { Difficulty, ExamFocus } from "@/lib/types";
import type { PracticeFilters } from "./PracticeAllList";

const PracticeAllList = dynamic(() => import("./PracticeAllList"), {
  ssr: false,
  loading: () => (
    <p className="mt-8 text-ui text-muted-foreground">Loading problems…</p>
  ),
});

type StatusFilter = "all" | "attempted" | "correct" | "bookmarked";

const defaultFilters: PracticeFilters = {
  difficulty: "all",
  exam: "all",
  type: "all",
  status: "all",
  ids: [],
};

function readFilters(search: string): PracticeFilters {
  const params = new URLSearchParams(search);
  const exam = params.get("exam");
  const type = params.get("type");
  const status = params.get("status");
  const rawIds = params.get("ids") ?? "";
  const exams = new Set(["all", "local", "national", "both", "foundations"]);
  const types = new Set(["all", "mc", "numeric"]);
  const statuses = new Set(["all", "attempted", "correct", "bookmarked"]);
  const ids = rawIds
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return {
    difficulty: parseDifficultyParam(params.get("difficulty")),
    exam: exams.has(exam ?? "") ? (exam as PracticeFilters["exam"]) : "all",
    type: types.has(type ?? "") ? (type as PracticeFilters["type"]) : "all",
    status: statuses.has(status ?? "") ? (status as StatusFilter) : "all",
    ids: [...new Set(ids)],
  };
}

function hasActiveFilters(filters: PracticeFilters): boolean {
  return (
    filters.difficulty !== "all" ||
    filters.exam !== "all" ||
    filters.type !== "all" ||
    filters.status !== "all" ||
    filters.ids.length > 0
  );
}

function buildFilterQuery(filters: PracticeFilters, includeIds = true): string {
  const params = new URLSearchParams();
  if (filters.difficulty !== "all") params.set("difficulty", String(filters.difficulty));
  if (filters.exam !== "all") params.set("exam", filters.exam);
  if (filters.type !== "all") params.set("type", filters.type);
  if (filters.status !== "all") params.set("status", filters.status);
  if (includeIds && filters.ids.length > 0) params.set("ids", filters.ids.join(","));
  return params.toString();
}

function matches(
  el: HTMLElement,
  filters: PracticeFilters,
  progress: ReturnType<typeof useProgress>["progress"],
) {
  const id = el.dataset.id ?? "";
  if (filters.ids.length > 0 && !filters.ids.includes(id)) {
    return false;
  }
  if (filters.difficulty !== "all" && el.dataset.difficulty !== String(filters.difficulty)) {
    return false;
  }
  const exam = el.dataset.exam;
  if (filters.exam !== "all") {
    // "both" means Local & National only — never match Foundations.
    if (filters.exam === "local" || filters.exam === "national") {
      if (exam !== filters.exam && exam !== "both") return false;
    } else if (exam !== filters.exam) {
      return false;
    }
  }
  if (filters.type !== "all" && el.dataset.type !== filters.type) return false;
  const attempt = progress.problemAttempts[id];
  if (filters.status === "attempted" && !(attempt && attempt.attempts > 0)) return false;
  if (filters.status === "correct" && !attempt?.lastCorrect) return false;
  if (filters.status === "bookmarked" && !progress.bookmarks.includes(id)) return false;
  return true;
}

function openHashTarget() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return false;
  const target = document.getElementById(hash);
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView();
    return true;
  }
  return false;
}

export function PracticeFilterBar({
  topic,
  topics,
  total,
  collapsible = false,
}: {
  topic: string;
  topics: { id: string; label: string }[];
  total: number;
  collapsible?: boolean;
}) {
  const router = useRouter();
  const { progress, hydrated } = useProgress();
  const [filters, setFilters] = useState<PracticeFilters>(defaultFilters);
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(!collapsible);
  const lastOpenedHash = useRef<string>("");

  const syncFromLocation = useCallback(() => {
    const nextFilters = readFilters(window.location.search);
    setFilters(nextFilters);
    if (hasActiveFilters(nextFilters) || window.location.hash.length > 1) {
      setExpanded(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    lastOpenedHash.current = "";
    syncFromLocation();
    const onHashChange = () => {
      if (window.location.hash.length > 1) {
        setExpanded(true);
        lastOpenedHash.current = "";
        window.requestAnimationFrame(() => {
          if (openHashTarget()) {
            lastOpenedHash.current = window.location.hash;
          }
        });
      }
    };
    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [topic, syncFromLocation]);

  useEffect(() => {
    if (!ready) return;

    const query = buildFilterQuery(filters, true);
    const path = topic === "all" ? "/practice" : `/practice/${topic}`;
    const next = query ? `${path}?${query}` : path;
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== next) {
      window.history.replaceState(null, "", `${next}${window.location.hash}`);
    }

    if (collapsible) return;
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

    const hash = window.location.hash;
    if (hash && hash !== lastOpenedHash.current) {
      if (openHashTarget()) {
        lastOpenedHash.current = hash;
      }
    }
  }, [filters, ready, progress, hydrated, topic, collapsible]);

  const active = hasActiveFilters(filters);
  const isListOpen = !collapsible || expanded || active;

  function updateFilters(updater: (current: PracticeFilters) => PracticeFilters) {
    setFilters((current) => {
      const next = updater(current);
      if (hasActiveFilters(next)) setExpanded(true);
      return next;
    });
  }

  function resetFilters() {
    setFilters(defaultFilters);
  }

  function clearIdSubset() {
    setFilters((current) => ({ ...current, ids: [] }));
  }

  return (
    <>
      <div className="mt-8 border-y border-border py-5">
        {filters.difficulty === 5 && (
          <p role="status" className="mb-5 text-ui-meta text-muted-foreground">
            No problems are labeled Advanced yet. The hardest published items are Challenging, so
            that filter is the top of the bank.
          </p>
        )}

        {filters.ids.length > 0 && (
          <div
            role="status"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-input bg-muted/40 px-4 py-2.5 text-ui-meta text-foreground"
          >
            <span>
              Showing the curated set of{" "}
              <span className="font-mono font-medium tabular-nums">{filters.ids.length}</span>{" "}
              problem{filters.ids.length === 1 ? "" : "s"} linked from a lesson.
            </span>
            <button
              type="button"
              onClick={clearIdSubset}
              className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs text-foreground transition-colors hover:border-foreground"
            >
              Show all {total} problems
            </button>
          </div>
        )}

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block text-sm">
            <span className="text-ui-meta text-muted-foreground">Subject</span>
            <select
              value={topic}
              onChange={(event) => {
                const value = event.target.value;
                const query = buildFilterQuery(filters, false);
                const base = value === "all" ? "/practice" : `/practice/${value}`;
                router.push(query ? `${base}?${query}` : base);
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
              updateFilters((current) => ({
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
            ]}
          />
          <FilterSelect
            label="Exam focus"
            value={filters.exam}
            onChange={(value) =>
              updateFilters((current) => ({ ...current, exam: value as ExamFocus | "all" }))
            }
            options={[
              ["all", "All exams"],
              ["foundations", examFocusLabel("foundations")],
              ["local", examFocusLabel("local")],
              ["national", examFocusLabel("national")],
              ["both", examFocusLabel("both")],
            ]}
          />
          <FilterSelect
            label="Format"
            value={filters.type}
            onChange={(value) =>
              updateFilters((current) => ({ ...current, type: value as PracticeFilters["type"] }))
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
              updateFilters((current) => ({ ...current, status: value as StatusFilter }))
            }
            options={[
              ["all", "All statuses"],
              ["attempted", "Attempted"],
              ["correct", "Solved"],
              ["bookmarked", "Bookmarked"],
            ]}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-ui-meta">
          <p className="text-muted-foreground" aria-live="polite">
            {isListOpen ? (
              <>
                Showing{" "}
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {shown ?? total}
                </span>{" "}
                of{" "}
                <span className="font-mono font-medium tabular-nums text-foreground">{total}</span>
              </>
            ) : (
              <>
                Choose a subject above, apply a filter, or browse all{" "}
                <span className="font-mono font-medium tabular-nums text-foreground">{total}</span>{" "}
                problems below.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {active ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input px-3 text-xs text-foreground transition-colors hover:border-foreground"
              >
                <RotateCcw className="size-3" aria-hidden />
                Reset filters
              </button>
            ) : null}

            {collapsible && !active ? (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={isListOpen}
                aria-controls="practice-problem-list"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-foreground"
              >
                {isListOpen ? (
                  <>
                    Hide full list
                    <ChevronUp className="size-3.5" aria-hidden />
                  </>
                ) : (
                  <>
                    Browse all {total} problems
                    <ChevronDown className="size-3.5" aria-hidden />
                  </>
                )}
              </button>
            ) : null}
          </div>
        </div>

        {isListOpen && shown === 0 ? (
          <p className="mt-5 border border-dashed border-input p-6 text-center text-ui text-muted-foreground">
            No problems match these filters.
          </p>
        ) : null}
      </div>

      {collapsible && isListOpen ? (
        <PracticeAllList filters={filters} onCountChange={setShown} />
      ) : null}
    </>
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
      <span className="text-ui-meta text-muted-foreground">{label}</span>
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
