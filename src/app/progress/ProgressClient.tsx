"use client";

import { useState } from "react";
import Link from "next/link";
import { lessons, subjectAreas } from "../../../content/curriculum";
import { allProblems } from "../../../content/problems";
import { useProgress } from "@/components/ProgressProvider";
import { problemTitle } from "@/lib/problem-display";

export function ProgressClient() {
  const { progress, exportJson, importJson, hydrated } = useProgress();
  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  if (!hydrated) {
    return <p className="text-ui text-muted-foreground">Loading progress…</p>;
  }

  const completed = lessons.filter(
    (l) => l.status === "published" && progress.completedLessons.includes(l.slug),
  );
  const attempts = Object.entries(progress.problemAttempts);
  const bookmarks = progress.bookmarks
    .map((id) => allProblems.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div>
      <h1 className="page-title">My progress</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        Progress is saved in this browser only. Export a backup before clearing site data or switching
        devices. Marking a lesson as read does not mean you have mastered its practice problems.
      </p>

      <section className="mt-10">
        <h2 className="section-heading">Lessons marked as read</h2>
        {completed.length === 0 ? (
          <p className="mt-2 text-ui text-muted-foreground">No lessons marked as read yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {completed.map((l) => (
              <li key={l.slug} className="py-2">
                <Link href={`/lessons/${l.slug}`} className="link text-ui font-medium">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Practice attempts</h2>
        {attempts.length === 0 ? (
          <p className="mt-2 text-ui text-muted-foreground">No practice attempts recorded.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border text-ui">
            {attempts.map(([id, a]) => {
              const p = allProblems.find((x) => x.id === id);
              return (
                <li key={id} className="py-2">
                  <Link href={`/practice?ids=${id}`} className="link font-medium">
                    {p ? problemTitle(p) : "Practice problem"}
                  </Link>
                  <span className="ml-2 text-ui-meta text-muted-foreground">
                    {a.attempts} attempt{a.attempts === 1 ? "" : "s"}
                    {a.lastCorrect ? " · last correct" : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Bookmarked problems</h2>
        {bookmarks.length === 0 ? (
          <p className="mt-2 text-ui text-muted-foreground">No bookmarks yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {bookmarks.map((p) => (
              <li key={p!.id} className="py-2">
                <Link href={`/practice?ids=${p!.id}`} className="link text-ui font-medium">
                  {problemTitle(p!)}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {progress.revisitTopics?.length ? (
        <section className="mt-10">
          <h2 className="section-heading">Subjects to revisit</h2>
          <ul className="mt-2 list-disc pl-6 text-ui">
            {progress.revisitTopics.map((t) => {
              const area = subjectAreas.find((a) => a.id === t);
              return <li key={t}>{area?.title ?? t}</li>;
            })}
          </ul>
        </section>
      ) : null}

      {progress.diagnosticResults ? (
        <section className="mt-10">
          <h2 className="section-heading">Starting-point check</h2>
          <p className="text-ui-meta text-muted-foreground">
            Taken {new Date(progress.diagnosticResults.takenAt).toLocaleString()}
          </p>
          <ul className="mt-2 space-y-1 text-ui">
            {Object.entries(progress.diagnosticResults.byTopic).map(([t, s]) => {
              const area = subjectAreas.find((a) => a.id === t);
              return (
                <li key={t}>
                  {area?.title ?? t}: {s.correct}/{s.total}
                </li>
              );
            })}
          </ul>
          <Link href="/diagnostic" className="link mt-2 inline-block text-ui">
            Retake check
          </Link>
        </section>
      ) : null}

      <section className="mt-10 border-t border-border pt-8">
        <h2 className="subheading">Backup</h2>
        <button
          type="button"
          className="mt-2 rounded-md border border-input px-3 py-1.5 text-ui hover:bg-muted"
          onClick={() => {
            void navigator.clipboard.writeText(exportJson());
            setMessage("Copied progress JSON to clipboard.");
          }}
        >
          Copy progress to clipboard
        </button>
        <div className="mt-4">
          <label className="block text-ui text-muted-foreground">
            Restore from backup JSON
            <textarea
              className="ui-input mt-1 min-h-[5rem] w-full max-w-xl py-2 font-mono text-xs"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
            />
          </label>
          <button
            type="button"
            className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground"
            onClick={() => {
              const ok = importJson(importText);
              setMessage(ok ? "Progress imported." : "Could not parse JSON.");
            }}
          >
            Import
          </button>
        </div>
        {message && <p className="mt-2 text-ui-meta text-muted-foreground">{message}</p>}
      </section>
    </div>
  );
}