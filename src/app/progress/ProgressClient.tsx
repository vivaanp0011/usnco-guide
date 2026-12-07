"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, RotateCcw, Trash2, Upload, X } from "lucide-react";
import { getPublishedLessons, subjectAreas } from "../../../content/curriculum";
import { allProblems } from "../../../content/problems";
import { diagnosticQuestions } from "../../../content/problems/diagnostic";
import { useProgress } from "@/components/ProgressProvider";
import { problemTitle } from "@/lib/problem-display";
import { pathNavLabels, studyPathHref } from "@/lib/study-paths";
import type { PathId } from "@/lib/types";

const PATHS: PathId[] = ["foundations", "local", "national"];

function problemHref(problem: { id: string; topic: string }) {
  if (problem.id.startsWith("diag-")) return "/diagnostic";
  if (problem.id.startsWith("eq-quiz-")) return "/quiz/equilibrium";
  return `/practice/${problem.topic}#${problem.id}`;
}

export function ProgressClient() {
  const {
    progress,
    exportJson,
    importJson,
    resetProgress,
    toggleBookmark,
    toggleRevisitTopic,
    hydrated,
  } = useProgress();

  const [importText, setImportText] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!hydrated) {
    return <p className="mt-8 text-ui text-muted-foreground">Loading saved progress…</p>;
  }

  const published = getPublishedLessons();
  const practiceProblems = allProblems.filter(
    (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
  );
  const completed = published.filter((l) => progress.completedLessons.includes(l.slug));
  const attempts = Object.entries(progress.problemAttempts)
    .filter(([, a]) => a.attempts > 0)
    .sort(([, a], [, b]) => b.lastAt.localeCompare(a.lastAt));
  const solvedCount = attempts.filter(([, a]) => a.lastCorrect).length;
  const solvedUnassisted = attempts.filter(([, a]) => a.lastCorrect && !a.solutionViewed).length;
  const missedProblems = attempts
    .filter(([, a]) => !a.lastCorrect)
    .map(([id]) => allProblems.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 5);

  const bookmarks = progress.bookmarks
    .map((id) => allProblems.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const lastLesson = progress.lastLessonSlug
    ? published.find((l) => l.slug === progress.lastLessonSlug)
    : undefined;
  const nextUnreadLesson =
    (lastLesson && !progress.completedLessons.includes(lastLesson.slug) ? lastLesson : undefined) ??
    published.find((l) => !progress.completedLessons.includes(l.slug));

  const draft = progress.diagnosticDraft;
  const draftCompleted = draft
    ? new Set([
        ...Object.entries(draft.answers)
          .filter(([, v]) => v.trim().length > 0)
          .map(([k]) => k),
        ...draft.skipped,
      ]).size
    : 0;
  const hasDiagnosticDraft = Boolean(draft && (draft.index > 0 || draftCompleted > 0));

  const lessonPct =
    published.length > 0 ? Math.round((completed.length / published.length) * 100) : 0;

  function downloadBackup() {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `usnco-guide-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Downloaded progress backup file.");
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === "string" ? reader.result : "";
      const ok = importJson(content);
      setMessage(
        ok
          ? `Restored progress from ${file.name}.`
          : "Could not read backup file. Make sure it is a valid USNCO Guide JSON export.",
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsText(file);
  }

  return (
    <div className="mt-8 space-y-12">
      {/* Next Actions */}
      <section className="border-y border-border py-6">
        <h2 className="section-heading">Next actions</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-ui-meta text-muted-foreground">
              {lastLesson ? "Continue this lesson" : "Start studying"}
            </p>
            {nextUnreadLesson ? (
              <p>
                <Link
                  href={`/lessons/${nextUnreadLesson.slug}`}
                  className="link inline-flex items-center gap-1.5 text-ui font-medium"
                >
                  {nextUnreadLesson.title}
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </p>
            ) : (
              <p className="text-ui text-foreground">All published lessons marked as read.</p>
            )}
            {hasDiagnosticDraft && (
              <p className="pt-1 text-ui-meta text-muted-foreground">
                Unfinished diagnostic:{" "}
                <Link href="/diagnostic" className="link">
                  Resume ({draftCompleted}/{diagnosticQuestions.length} done)
                </Link>
              </p>
            )}
          </div>

          <div className="space-y-2 border-t border-border pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <p className="text-ui-meta text-muted-foreground">Retry missed problems</p>
            {missedProblems.length > 0 ? (
              <ul className="space-y-1.5 text-ui-meta">
                {missedProblems.map((p) => (
                  <li key={p.id}>
                    <Link href={problemHref(p)} className="link">
                      {problemTitle(p)}
                    </Link>{" "}
                    <span className="font-mono text-xs text-muted-foreground">({p.id})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-ui-meta text-muted-foreground">
                No missed problems waiting for retry.{" "}
                <Link href="/practice" className="link">
                  Open practice bank
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Ruled Ledger Summary */}
      <dl className="grid grid-cols-2 gap-y-6 border-b border-border pb-10 sm:grid-cols-4 sm:gap-x-8">
        <div>
          <dt className="text-ui-meta text-muted-foreground">Lessons read</dt>
          <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground">
            {completed.length} / {published.length}
          </dd>
          <p className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
            {lessonPct}% complete
          </p>
        </div>
        <div>
          <dt className="text-ui-meta text-muted-foreground">Problems solved</dt>
          <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground">
            {solvedCount} / {practiceProblems.length}
          </dd>
          <p className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
            {solvedUnassisted} unassisted · {attempts.length} attempted
          </p>
        </div>
        <div>
          <dt className="text-ui-meta text-muted-foreground">Saved</dt>
          <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground">
            {bookmarks.length}
          </dd>
          <p className="mt-0.5 text-xs text-muted-foreground">Bookmarked problems</p>
        </div>
        <div>
          <dt className="text-ui-meta text-muted-foreground">Diagnostic</dt>
          <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground">
            {progress.diagnosticResults
              ? `${Object.values(progress.diagnosticResults.byTopic).reduce((s, v) => s + v.correct, 0)} / ${Object.values(progress.diagnosticResults.byTopic).reduce((s, v) => s + v.total, 0)}`
              : "—"}
          </dd>
          <p className="mt-0.5 text-xs text-muted-foreground">
            <Link href="/diagnostic" className="link">
              {hasDiagnosticDraft
                ? "Resume draft"
                : progress.diagnosticResults
                  ? "Retake"
                  : "Take diagnostic"}
            </Link>
          </p>
        </div>
      </dl>

      {/* Study Path Completion */}
      <section>
        <h2 className="section-heading">By study path</h2>
        <div className="mt-5 grid gap-8 border-b border-border pb-10 md:grid-cols-3">
          {PATHS.map((path) => {
            const pathLessons = published.filter((l) => l.path === path);
            const pathDone = pathLessons.filter((l) =>
              progress.completedLessons.includes(l.slug),
            ).length;
            const pct =
              pathLessons.length > 0 ? Math.round((pathDone / pathLessons.length) * 100) : 0;
            return (
              <Link key={path} href={studyPathHref(path)} className="group block">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="subheading text-foreground group-hover:underline underline-offset-4">
                    {pathNavLabels[path]}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {pathDone}/{pathLessons.length}
                  </span>
                </div>
                <div className="mt-3 h-1 w-full bg-border">
                  <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-2 font-mono text-xs tabular-nums text-muted-foreground">
                  {pct}% read
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bookmarks & Practice Attempts */}
      <div className="grid gap-12 lg:grid-cols-2">
        <section>
          <h2 className="section-heading">Saved problems</h2>
          {bookmarks.length === 0 ? (
            <p className="mt-3 text-ui text-muted-foreground">
              None yet. Save any practice problem to keep it here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {bookmarks.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-3 py-3 text-ui"
                >
                  <Link href={problemHref(p)} className="link font-medium">
                    {problemTitle(p)}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(p.id)}
                    aria-label={`Remove saved problem ${problemTitle(p)}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="section-heading">Recent practice attempts</h2>
          {attempts.length === 0 ? (
            <p className="mt-3 text-ui text-muted-foreground">
              No graded attempts recorded yet. Open the{" "}
              <Link href="/practice" className="link">
                practice bank
              </Link>
              .
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {attempts.slice(0, 12).map(([id, a]) => {
                const p = allProblems.find((x) => x.id === id);
                return (
                  <li
                    key={id}
                    className="flex items-center justify-between gap-3 py-3 text-ui"
                  >
                    <div className="min-w-0">
                      <Link
                        href={p ? problemHref(p) : "/practice"}
                        className="link block truncate font-medium"
                      >
                        {p ? problemTitle(p) : id}
                      </Link>
                      <p className="font-mono text-xs tabular-nums text-muted-foreground">
                        {a.attempts} attempt{a.attempts === 1 ? "" : "s"}
                      </p>
                    </div>
                    {a.lastCorrect ? (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-foreground">
                        <Check className="size-3.5" aria-hidden />
                        {a.solutionViewed ? "Solved with help" : "Solved"}
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground">
                        <X className="size-3.5" aria-hidden />
                        Retry
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Revisit Topics & Diagnostic */}
      {(progress.revisitTopics.length > 0 || progress.diagnosticResults) && (
        <div className="grid gap-12 border-t border-border pt-10 lg:grid-cols-2">
          {progress.revisitTopics.length > 0 && (
            <section>
              <h2 className="section-heading">Subjects to revisit</h2>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {progress.revisitTopics.map((t) => {
                  const area = subjectAreas.find((a) => a.id === t);
                  return (
                    <li
                      key={t}
                      className="flex items-center justify-between gap-3 py-3 text-ui"
                    >
                      <Link href={`/practice/${t}`} className="link text-foreground">
                        {area?.title ?? t}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleRevisitTopic(t)}
                        className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Remove
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {progress.diagnosticResults && (
            <section>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="section-heading">Last diagnostic</h2>
                <Link href="/diagnostic" className="link text-ui-meta">
                  Retake
                </Link>
              </div>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {new Date(progress.diagnosticResults.takenAt).toLocaleDateString()}
              </p>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {Object.entries(progress.diagnosticResults.byTopic).map(([t, s]) => {
                  const area = subjectAreas.find((a) => a.id === t);
                  return (
                    <li
                      key={t}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="text-foreground">{area?.title ?? t}</span>
                      <span className="font-mono tabular-nums text-muted-foreground">
                        {s.correct} / {s.total}
                        {s.skipped ? ` (${s.skipped} skipped)` : ""}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Backup & Transfer */}
      <section className="border-t border-border pt-10">
        <h2 className="section-heading">Backup &amp; transfer</h2>
        <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
          Progress saves automatically in this browser with no sign-in required. Export a JSON
          backup to keep a copy or move your study history to another browser.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={downloadBackup}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            <Download className="size-3.5" aria-hidden />
            Download backup (.json)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-input px-4 text-sm text-foreground transition-colors hover:border-foreground"
          >
            <Upload className="size-3.5" aria-hidden />
            Restore from file
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileUpload}
            className="sr-only"
            aria-label="Upload progress backup JSON file"
          />

          <button
            type="button"
            onClick={async () => {
              try {
                if (!navigator.clipboard?.writeText) {
                  throw new Error("Clipboard API unavailable");
                }
                await navigator.clipboard.writeText(exportJson());
                setMessage("Copied progress JSON to clipboard.");
              } catch {
                setMessage(
                  "Could not copy to clipboard in this browser. Use Download backup (.json) instead.",
                );
              }
            }}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-input px-4 text-sm text-foreground transition-colors hover:border-foreground"
          >
            <Copy className="size-3.5" aria-hidden />
            Copy JSON
          </button>
        </div>

        <details className="mt-6">
          <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
            Paste JSON manually or clear saved data
          </summary>
          <div className="mt-4 space-y-5 border-t border-border pt-5">
            <div>
              <label className="block text-sm text-muted-foreground">
                Paste backup JSON
                <textarea
                  className="ui-input mt-1.5 min-h-[5.5rem] w-full max-w-2xl font-mono text-xs"
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder='{"version": 1, "completedLessons": [...]}'
                />
              </label>
              <button
                type="button"
                disabled={!importText.trim()}
                onClick={() => {
                  const ok = importJson(importText);
                  setMessage(ok ? "Progress imported." : "Could not parse JSON.");
                  if (ok) setImportText("");
                }}
                className="mt-2.5 inline-flex h-9 items-center gap-1.5 rounded-md border border-input px-3.5 text-sm text-foreground transition-colors hover:border-foreground disabled:opacity-35"
              >
                <RotateCcw className="size-3.5" aria-hidden />
                Import JSON
              </button>
            </div>

            <div className="border-t border-border pt-5">
              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input px-3.5 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                >
                  <Trash2 className="size-3.5" aria-hidden />
                  Clear all saved progress
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="text-foreground">Reset all lessons, attempts, and bookmarks?</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetProgress();
                      setConfirmClear(false);
                      setMessage("Cleared all local progress.");
                    }}
                    className="inline-flex h-9 items-center rounded-md bg-foreground px-3.5 text-sm font-medium text-background"
                  >
                    Confirm reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="inline-flex h-9 items-center rounded-md border border-input px-3.5 text-sm text-foreground"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </details>

        {message && (
          <p role="status" className="mt-4 font-mono text-xs text-foreground">
            {message}
          </p>
        )}
      </section>
    </div>
  );
}