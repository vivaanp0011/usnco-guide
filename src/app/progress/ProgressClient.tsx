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
    return <p className="text-muted-foreground">Loading progress…</p>;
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
      <h1 className="text-2xl font-semibold text-foreground">Progress</h1>
      <p className="mt-2 text-zinc-300">
        Progress is stored in this browser only (localStorage). Use export/import to move it to
        another device. Clearing site data will reset progress.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Completed lessons</h2>
        {completed.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No lessons marked complete yet.</p>
        ) : (
          <ul className="mt-2 list-disc pl-6 text-sm">
            {completed.map((l) => (
              <li key={l.slug}>
                <Link href={`/lessons/${l.slug}`} className="text-sky-300 hover:underline">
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
          <p className="mt-2 text-sm text-muted-foreground">No practice attempts recorded.</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm text-zinc-300">
            {attempts.map(([id, a]) => (
              <li key={id}>
                <Link href={`/practice#${id}`} className="text-sky-300 hover:underline">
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
          <p className="mt-2 text-sm text-muted-foreground">No bookmarked problems.</p>
        ) : (
          <ul className="mt-2 list-disc pl-6 text-sm">
            {bookmarks.map((p) =>
              p ? (
                <li key={p.id}>
                  <Link href={`/practice#${p.id}`} className="text-sky-300 hover:underline">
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
          <p className="mt-2 text-sm text-muted-foreground">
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
          <p className="text-xs text-muted-foreground">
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

      <section className="mt-10 rounded-md border border-border p-4">
        <h2 className="font-semibold">Export / import</h2>
        <button
          type="button"
          className="mt-2 rounded border border-input px-3 py-1.5 text-sm hover:bg-muted"
          onClick={() => {
            void navigator.clipboard.writeText(exportJson());
            setMessage("Copied JSON to clipboard.");
          }}
        >
          Copy progress JSON
        </button>
        <textarea
          className="mt-3 w-full rounded border border-input p-2 text-xs font-mono"
          rows={5}
          placeholder="Paste progress JSON to import"
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
        />
        <button
          type="button"
          className="mt-2 rounded bg-zinc-100 px-3 py-1.5 text-sm text-zinc-950"
          onClick={() => {
            const ok = importJson(importText);
            setMessage(ok ? "Import successful." : "Invalid JSON or version.");
          }}
        >
          Import
        </button>
        {message && <p className="mt-2 text-sm text-muted-foreground">{message}</p>}
      </section>
    </div>
  );
}