"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { equilibriumProblems } from "../../../content/problems/equilibrium";
import { ProblemRunner } from "@/components/ProblemRunner";
import { useProgress } from "@/components/ProgressProvider";
import type { Difficulty, ExamFocus } from "@/lib/types";
import Link from "next/link";

const all = equilibriumProblems;

export function PracticeClient() {
  const searchParams = useSearchParams();
  const initialTopic = searchParams.get("topic") ?? "all";
  const { progress } = useProgress();

  const [topic, setTopic] = useState(initialTopic);
  const [difficulty, setDifficulty] = useState<"all" | Difficulty>("all");
  const [exam, setExam] = useState<"all" | ExamFocus>("all");
  const [type, setType] = useState<"all" | "mc" | "numeric">("all");
  const [status, setStatus] = useState<"all" | "attempted" | "correct" | "bookmarked">("all");

  const filtered = useMemo(() => {
    return all.filter((p) => {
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
  }, [topic, difficulty, exam, type, status, progress]);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Practice</h1>
      <p className="mt-2 text-neutral-700">
        Original problems with hints, solutions, and numeric grading where applicable. Equilibrium
        bank: {all.length} problems.{" "}
        <Link href="/quiz/equilibrium" className="text-accent hover:underline">
          Take the equilibrium mastery quiz
        </Link>
        .
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <FilterSelect label="Topic" value={topic} onChange={setTopic} options={[["all", "All"], ["equilibrium", "Equilibrium"]]} />
        <FilterSelect
          label="Difficulty"
          value={String(difficulty)}
          onChange={(v) => setDifficulty(v === "all" ? "all" : (Number(v) as Difficulty))}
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
          onChange={(v) => setExam(v as typeof exam)}
          options={[
            ["all", "All"],
            ["local", "Local"],
            ["national", "National"],
            ["both", "Both"],
          ]}
        />
        <FilterSelect
          label="Type"
          value={type}
          onChange={(v) => setType(v as typeof type)}
          options={[
            ["all", "All"],
            ["mc", "Multiple choice"],
            ["numeric", "Numerical"],
          ]}
        />
        <FilterSelect
          label="Status"
          value={status}
          onChange={(v) => setStatus(v as typeof status)}
          options={[
            ["all", "All"],
            ["attempted", "Attempted"],
            ["correct", "Last attempt correct"],
            ["bookmarked", "Bookmarked"],
          ]}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-md border border-dashed border-neutral-300 p-6 text-center text-neutral-600">
          No problems match these filters. Reset filters or bookmark problems as you work.
        </p>
      ) : (
        <ul className="mt-8 space-y-8">
          {filtered.map((p) => (
            <li key={p.id}>
              <ProblemRunner problem={p} />
            </li>
          ))}
        </ul>
      )}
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
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  const opts = options;
  return (
    <label className="block text-sm">
      <span className="text-neutral-600">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded border border-neutral-300 px-2 py-1.5"
      >
        {opts.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}