"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import {
  practiceTopicSummaries,
  problemsForTopic,
  type PracticeTopicSummary,
} from "@/lib/practice-bank";
import { difficultyLabel } from "@/lib/labels";
import { problemTitle } from "@/lib/problem-display";
import {
  buildFilterQuery,
  matchesProblem,
  readFilters,
  type PracticeFilters,
} from "@/lib/practice-filters";
import { ProblemDisclosure } from "./ProblemDisclosure";

const { topics, total } = practiceTopicSummaries();
const all = topics.map((topic) => ({
  topic,
  problems: problemsForTopic(topic.id).sort((a, b) => a.difficulty - b.difficulty),
}));
const defaults = readFilters("");
const levels = ([1, 2, 3, 4, 5] as const).map((d) => [String(d), difficultyLabel(d)]);
const exams = [
  ["foundations", "Foundations"],
  ["local", "Local Exam"],
  ["national", "National Exam"],
  ["both", "On both exams"],
];
const formats = [
  ["mc", "Multiple choice"],
  ["numeric", "Numeric"],
];
const statuses = [
  ["new", "Unseen"],
  ["attempted", "Attempted"],
  ["correct", "Solved"],
  ["retry", "Needs review"],
  ["bookmarked", "Saved"],
];

function Filter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[][];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select className="ui-input" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="all">{label}</option>
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function PracticeBank({ topic }: { topic?: PracticeTopicSummary }) {
  const router = useRouter();
  const { progress, hydrated } = useProgress();
  const [filters, setFilters] = useState(defaults);
  const [open, setOpen] = useState<string[]>([]);
  const [target, setTarget] = useState("");
  const [expanded, setExpanded] = useState(false);
  const groups = all
    .filter((g) => !topic || g.topic.id === topic.id)
    .map((group) => ({
      topic: group.topic,
      problems: group.problems.filter((p) =>
        matchesProblem(p, filters, progress, open.includes(p.id)),
      ),
    }))
    .filter((g) => g.problems.length);
  const count = groups.reduce((n, g) => n + g.problems.length, 0);
  const active = !!buildFilterQuery(filters);
  const visible = expanded || topic || active ? groups : groups.slice(0, 2);
  const visibleCount = visible.reduce((n, g) => n + g.problems.length, 0);
  const nextQuery = buildFilterQuery({ ...filters, ids: [] });
  const subjectLink = (id: string) => (id === "all" ? "/practice" : "/practice/" + id) + nextQuery;

  useEffect(() => {
    function sync() {
      setFilters(readFilters(window.location.search));
      const hash = window.location.hash.slice(1);
      if (hash) setExpanded(true);
      setTarget(hash);
    }
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, [topic?.id]);

  useEffect(() => {
    if (!target || !hydrated) return;
    const el = document.getElementById(target);
    if (el instanceof HTMLDetailsElement && el.classList.contains("problem-details")) {
      el.open = true;
      el.scrollIntoView({ block: "start" });
    }
    setTarget("");
  }, [target, hydrated]);

  function change(patch: Partial<PracticeFilters>) {
    const next = { ...filters, ...patch };
    setOpen([]);
    setFilters(next);
    window.history.replaceState(null, "", window.location.pathname + buildFilterQuery(next));
  }
  function onOpenChange(id: string, isOpen: boolean) {
    setOpen((old) => (isOpen ? [...new Set([...old, id])] : old.filter((v) => v !== id)));
  }

  return (
    <div className="directory practice-layout">
      <nav aria-label="Practice subjects" className="list-nav subject-nav">
        <p className="nav-label">Subjects</p>
        {[{ id: "all", shortLabel: "All subjects", count: total }, ...topics].map((t) => (
          <Link
            href={subjectLink(t.id)}
            key={t.id}
            aria-current={t.id === (topic?.id ?? "all") ? "page" : undefined}
          >
            {t.shortLabel}
            <span>{t.count}</span>
          </Link>
        ))}
      </nav>
      <div className="bank-results">
        <div className="filter-row bank-top">
          <label className="filter-search">
            <Search size={18} />
            <input
              maxLength={100}
              type="search"
              className="ui-input"
              aria-label="Find a problem"
              placeholder="Search by concept, title or ID"
              value={filters.q}
              onChange={(e) => change({ q: e.target.value })}
            />
          </label>
          <div className="subject-switch">
            <Filter
              label="All subjects"
              options={topics.map((t) => [t.id, t.shortLabel])}
              value={topic?.id ?? "all"}
              onChange={(id) => router.push(subjectLink(id))}
            />
          </div>
        </div>
        <div className="bank-selects">
          <Filter
            label="All levels"
            options={levels}
            value={String(filters.difficulty)}
            onChange={(raw) => change({ difficulty: readFilters("difficulty=" + raw).difficulty })}
          />
          <Filter
            label="All exams"
            options={exams}
            value={filters.exam}
            onChange={(raw) => change({ exam: raw as PracticeFilters["exam"] })}
          />
          <Filter
            label="All formats"
            options={formats}
            value={filters.type}
            onChange={(raw) => change({ type: raw as PracticeFilters["type"] })}
          />
          <Filter
            label="All statuses"
            options={statuses}
            value={filters.status}
            onChange={(raw) => change({ status: raw as PracticeFilters["status"] })}
          />
        </div>
        <div className="result-line">
          <p role="status">
            {count} of {topic?.count ?? total} problems
          </p>
          {filters.ids.length > 0 && (
            <button className="pill-btn" onClick={() => change({ ids: [] })}>
              Lesson set <X size={14} />
            </button>
          )}
          {active && (
            <button className="more" onClick={() => change(defaults)}>
              <RotateCcw size={14} />
              Clear filters
            </button>
          )}
        </div>
        <div className="chapter-list" id="practice-problem-list">
          {visible.map((group) => (
            <section key={group.topic.id}>
              {!topic && (
                <div className="group-heading">
                  <h2 className="section-heading">
                    <Link href={subjectLink(group.topic.id)}>
                      {group.topic.shortLabel}{" "}
                      <ArrowUpRight size={19} className="inline text-muted-foreground" />
                    </Link>
                  </h2>
                </div>
              )}
              <div className="problem-list">
                {group.problems.map((p) => (
                  <ProblemDisclosure
                    key={p.id}
                    title={problemTitle(p)}
                    problem={p}
                    onOpenChange={onOpenChange}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
        {count === 0 && (
          <p className="empty-state">
            No problems match. Try another subject or clear the filters.
          </p>
        )}
        {visibleCount < count && (
          <button className="action mt-6 w-full" onClick={() => setExpanded(true)}>
            Show all {count} problems
          </button>
        )}
      </div>
    </div>
  );
}
