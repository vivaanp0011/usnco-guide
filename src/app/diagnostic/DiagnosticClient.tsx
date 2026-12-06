"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { diagnosticQuestions } from "../../../content/problems/diagnostic";
import { MathText } from "@/components/MathText";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { useProgress } from "@/components/ProgressProvider";
import { recommendLessonsForTopic } from "@/lib/recommendations";
import { subjectAreas } from "../../../content/curriculum";
import { lessons } from "../../../content/curriculum";

const PRELIMINARY_THRESHOLD = 2;

export function DiagnosticClient() {
  const { setDiagnosticResults, toggleRevisitTopic } = useProgress();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  const q = diagnosticQuestions[index];
  const total = diagnosticQuestions.length;

  const byTopic = useMemo(() => {
    const map: Record<string, { correct: number; total: number }> = {};
    for (const item of diagnosticQuestions) {
      if (!map[item.diagnosticTopic]) map[item.diagnosticTopic] = { correct: 0, total: 0 };
      map[item.diagnosticTopic].total += 1;
    }
    for (const item of diagnosticQuestions) {
      const a = answers[item.id];
      if (!a) continue;
      let ok = false;
      if (item.type === "mc") ok = gradeMcAnswer(a, String(item.answer));
      else ok = gradeNumericAnswer(a, Number(item.answer), { tolerance: item.tolerance, answerUnit: item.answerUnit, requireUnit: item.requireUnit }).correct;
      if (ok) map[item.diagnosticTopic].correct += 1;
    }
    return map;
  }, [answers]);

  function submitAnswer(value: string) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  }

  function scoreItem(item: (typeof diagnosticQuestions)[0], response: string | undefined) {
    if (!response) return false;
    if (item.type === "mc") return gradeMcAnswer(response, String(item.answer));
    return gradeNumericAnswer(response, Number(item.answer), {
      tolerance: item.tolerance,
      answerUnit: item.answerUnit,
      requireUnit: item.requireUnit,
    }).correct;
  }

  function finishDiagnostic(finalAnswers: Record<string, string>) {
    const results: Record<string, { correct: number; total: number }> = {};
    for (const item of diagnosticQuestions) {
      if (!results[item.diagnosticTopic]) results[item.diagnosticTopic] = { correct: 0, total: 0 };
      results[item.diagnosticTopic].total += 1;
      if (scoreItem(item, finalAnswers[item.id])) results[item.diagnosticTopic].correct += 1;
    }
    setDiagnosticResults(results);
    setFinished(true);
  }

  function next() {
    if (index + 1 < total) setIndex(index + 1);
    else finishDiagnostic(answers);
  }

  if (finished) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">Diagnostic results</h1>
        <p className="mt-2 text-neutral-700">
          Topic-level results below. This diagnostic does not predict USNCO qualification or use
          official score cutoffs.
        </p>
        <ul className="mt-6 space-y-4">
          {Object.entries(byTopic).map(([topicId, stats]) => {
            const area = subjectAreas.find((s) => s.id === topicId);
            const preliminary = stats.total < PRELIMINARY_THRESHOLD;
            const recs = recommendLessonsForTopic(topicId);
            return (
              <li key={topicId} className="rounded-md border border-neutral-200 p-4">
                <h2 className="font-medium text-neutral-900">{area?.title ?? topicId}</h2>
                <p className="text-sm text-neutral-600">
                  {stats.correct} / {stats.total} correct
                  {preliminary ? " · Preliminary (few questions in this topic)" : ""}
                </p>
                {stats.correct < stats.total && (
                  <button
                    type="button"
                    className="mt-2 text-xs text-accent hover:underline"
                    onClick={() => toggleRevisitTopic(topicId)}
                  >
                    Toggle “revisit” on Progress
                  </button>
                )}
                {recs.length > 0 ? (
                  <p className="mt-2 text-sm">
                    Recommended lessons:{" "}
                    {recs.map((slug, i) => {
                      const l = lessons.find((x) => x.slug === slug);
                      return (
                        <span key={slug}>
                          <Link href={`/lessons/${slug}`} className="text-accent hover:underline">
                            {l?.title}
                          </Link>
                          {i < recs.length - 1 ? "; " : ""}
                        </span>
                      );
                    })}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-neutral-600">
                    Full lessons for this topic are not published yet—check the curriculum for
                    planned units.
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <Link href="/curriculum" className="mt-8 inline-block text-accent hover:underline">
          Back to curriculum
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Diagnostic</h1>
      <p className="mt-2 text-neutral-700">
        Short mixed-topic check ({total} questions). Results recommend lessons where content exists.
      </p>
      <p className="mt-4 text-sm text-neutral-500">
        Question {index + 1} of {total}
      </p>
      <div className="mt-4 rounded-md border border-neutral-200 p-5">
        <MathText>{q.question}</MathText>
        {q.type === "mc" && q.choices && (
          <ul className="mt-4 space-y-2">
            {q.choices.map((c, i) => {
              const letter = "ABCDEF"[i];
              return (
                <li key={letter}>
                  <label className="flex gap-2">
                    <input
                      type="radio"
                      name="diag"
                      checked={answers[q.id] === letter}
                      onChange={() => submitAnswer(letter)}
                    />
                    <MathText inline>{`${letter}. ${c}`}</MathText>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
        {q.type === "numeric" && (
          <input
            className="mt-4 w-full max-w-xs rounded border border-neutral-300 px-3 py-2 text-sm"
            value={answers[q.id] ?? ""}
            onChange={(e) => submitAnswer(e.target.value)}
            placeholder="Your answer"
          />
        )}
        <button
          type="button"
          className="mt-4 rounded bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          disabled={!answers[q.id]}
          onClick={next}
        >
          {index + 1 === total ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}