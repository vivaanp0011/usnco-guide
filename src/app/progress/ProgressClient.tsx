"use client";

import { useState } from "react";
import Link from "next/link";
import { lessons, subjectAreas } from "../../../content/curriculum";
import { useProgress } from "@/components/ProgressProvider";
import { equilibriumProblems } from "../../../content/problems/equilibrium";

export function ProgressClient() {
  const { progress, exportJson, importJson, hydrated } = useProgress();
  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  if (!hydrated) {
    return <p className="text-neutral-600">Loading progress…</p>;
  }

  const completed = lessons.filter(
    (l) => l.status === "published" && progress.completedLessons.includes(l.slug),
  );
  const attempts = Object.entries(progress.problemAttempts);
  const bookmarks = progress.bookmarks
    .map((id) => equilibriumProblems.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Progress</h1>
      <p className="mt-2 text-neutral-700">
        Progress is stored in this browser only (localStorage). Use export/import to move it to
        another device. Clearing site data will reset progress.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Completed lessons</h2>
        {completed.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">No lessons marked complete yet.</p>
        ) : (
          <ul className="mt-2 list-disc pl-6 text-sm">
            {completed.map((l) => (
              <li key={l.slug}>
                <Link href={`/lessons/${l.slug}`} className="text-accent hover:underline">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Problem attempts</h2>
        {attempts.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">No practice attempts recorded.</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-neutral-700">
            {attempts.map(([id, a]) => (
              <li key={id}>
                <Link href={`/practice#${id}`} className="text-accent hover:underline">
                  {id}
                </Link>
                : {a.attempts} attempt{a.attempts === 1 ? "" : "s"}, last{" "}
                {a.lastCorrect ? "correct" : "incorrect"}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Bookmarks</h2>
        {bookmarks.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">No bookmarked problems.</p>
        ) : (
          <ul className="mt-2 list-disc pl-6 text-sm">
            {bookmarks.map((p) =>
              p ? (
                <li key={p.id}>
                  <Link href={`/practice#${p.id}`} className="text-accent hover:underline">
                    {p.id} — {p.topic}
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Topics to revisit</h2>
        {progress.revisitTopics.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">
            Mark topics from the diagnostic or add them here when we expose that control on results.
          </p>
        ) : (
          <ul className="mt-2 list-disc pl-6 text-sm">
            {progress.revisitTopics.map((t) => {
              const area = subjectAreas.find((s) => s.id === t);
              return <li key={t}>{area?.title ?? t}</li>;
            })}
          </ul>
        )}
      </section>

      {progress.diagnosticResults && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold">Last diagnostic</h2>
          <p className="text-xs text-neutral-500">
            {new Date(progress.diagnosticResults.takenAt).toLocaleString()}
          </p>
          <ul className="mt-2 text-sm">
            {Object.entries(progress.diagnosticResults.byTopic).map(([topic, s]) => (
              <li key={topic}>
                {subjectAreas.find((a) => a.id === topic)?.title ?? topic}: {s.correct}/{s.total}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 rounded-md border border-neutral-200 p-4">
        <h2 className="font-semibold">Export / import</h2>
        <button
          type="button"
          className="mt-2 rounded border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-50"
          onClick={() => {
            void navigator.clipboard.writeText(exportJson());
            setMessage("Copied JSON to clipboard.");
          }}
        >
          Copy progress JSON
        </button>
        <textarea
          className="mt-3 w-full rounded border border-neutral-300 p-2 text-xs font-mono"
          rows={5}
          placeholder="Paste progress JSON to import"
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
        />
        <button
          type="button"
          className="mt-2 rounded bg-accent px-3 py-1.5 text-sm text-white"
          onClick={() => {
            const ok = importJson(importText);
            setMessage(ok ? "Import successful." : "Invalid JSON or version.");
          }}
        >
          Import
        </button>
        {message && <p className="mt-2 text-sm text-neutral-600">{message}</p>}
      </section>
    </div>
  );
}