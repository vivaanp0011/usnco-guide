"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, Printer, RotateCcw } from "lucide-react";
import { MathText } from "@/components/MathText";
import { useProgress } from "@/components/ProgressProvider";
import { writtenScore } from "@/lib/written-scores";
import type { WrittenPart } from "../../../../../content/written";
import {
  writtenIndex,
  responseLimit,
  type WrittenSlug,
} from "../../../../../content/written-index";
import { getLessonBySlug } from "../../../../../content/curriculum";

type Mark = [boolean, boolean];

function Part({ slug, part, index }: { slug: WrittenSlug; part: WrittenPart; index: number }) {
  const { progress, hydrated, setWrittenPart } = useProgress();
  const [marking, setMarking] = useState<Mark>();
  const attempt = progress.written?.[slug]?.[index];
  const response = attempt?.response ?? "";
  const credit = attempt?.credit;
  const letter = "ABCD"[index];
  const canEdit = hydrated && !marking && !credit;
  const lesson = getLessonBySlug(part.lesson);
  const label = "Part " + letter;
  return (
    <section id={"part-" + letter} className="written-part" aria-labelledby={"heading-" + letter}>
      <div className="part-heading">
        <h2 id={"heading-" + letter}>{label}</h2>
        <span className={credit ? "scored" : ""}>
          {credit ? (
            <>
              <CheckCircle2 size={16} /> Self-score · {credit.filter(Boolean).length} / 2
            </>
          ) : (
            "2 points"
          )}
        </span>
      </div>
      <p>{part.prompt}</p>
      <div className="no-print">
        {canEdit && (
          <>
            <label className="mt-4 block">
              <span className="sr-only">Your answer to {label}</span>
              <textarea
                className="ui-input"
                rows={4}
                maxLength={responseLimit}
                value={response}
                placeholder="Write your reasoning here, or use paper."
                onChange={(e) => setWrittenPart(slug, index, { response: e.target.value })}
              />
            </label>
            {response.length > responseLimit - 200 && (
              <p role="status" className="text-ui-meta text-muted-foreground">
                {responseLimit - response.length} characters left
              </p>
            )}
          </>
        )}
        {!canEdit && response && (
          <div className="response-text">
            <strong>Your work</strong>
            <p>{response}</p>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-4 mt-4">
          {!marking && (
            <button
              className="action"
              disabled={!hydrated}
              onClick={() => setMarking(credit ?? [false, false])}
            >
              <BookOpen size={16} />
              {credit ? "Review score" : "Compare & score"}
            </button>
          )}
          {credit && !marking && (
            <button className="more" onClick={() => setWrittenPart(slug, index, { response })}>
              <RotateCcw size={15} />
              Revise & rescore
            </button>
          )}
        </div>
        {marking && (
          <div className="written-solution">
            <h3>Worked solution</h3>
            <MathText>{part.solution}</MathText>
            <fieldset>
              <legend>Give yourself one point for each step you showed.</legend>
              {part.criteria.map((criterion, i) => (
                <label key={i}>
                  <input
                    type="checkbox"
                    checked={marking[i]}
                    onChange={(e) => {
                      const updated: Mark = [...marking];
                      updated[i] = e.target.checked;
                      setMarking(updated);
                    }}
                  />
                  <span>{criterion}</span>
                </label>
              ))}
            </fieldset>
            <div className="flex flex-wrap gap-5 items-center">
              <button
                className="action main"
                onClick={() => {
                  setWrittenPart(slug, index, { response, credit: marking });
                  setMarking(undefined);
                }}
              >
                Record {marking.filter(Boolean).length} / 2
              </button>
              <button className="more" onClick={() => setMarking(undefined)}>
                Cancel
              </button>
            </div>
            {lesson && (
              <Link href={"/lessons/" + lesson.slug} className="more mt-5">
                {lesson.title} <ArrowRight size={15} />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export function WrittenWorksheet({ slug, parts }: { slug: WrittenSlug; parts: WrittenPart[] }) {
  const { progress } = useProgress();
  const attempts = progress.written?.[slug];
  const { complete, reviewed, points } = writtenScore(attempts);
  const index = writtenIndex.findIndex((r) => r.slug === slug);
  const next = writtenIndex[index + 1];
  const gaps = [
    ...new Set(
      parts.filter((_, i) => attempts?.[i]?.credit?.includes(false)).map((part) => part.lesson),
    ),
  ];
  return (
    <>
      <div className="worksheet-tools no-print">
        <p>
          Show your reasoning before scoring. Text and recorded scores are saved in this browser and
          included in your progress export.
        </p>
        <button className="action" onClick={() => window.print()}>
          <Printer size={16} />
          Print questions
        </button>
      </div>
      {parts.map((part, index) => (
        <Part key={index} slug={slug} part={part} index={index} />
      ))}
      <section className="study-next no-print">
        <h2 className="section-heading" aria-live="polite" aria-atomic="true">
          {complete
            ? "Self-score · " + points + " / " + parts.length * 2
            : reviewed + " of " + parts.length + " parts scored"}
        </h2>
        {gaps.length > 0 && (
          <details open={complete} className="my-4">
            <summary className="more">
              Review missed steps <ChevronDown size={16} />
            </summary>
            <ul>
              {gaps.map((id) => (
                <li key={id}>
                  <Link href={"/lessons/" + id} className="link">
                    {getLessonBySlug(id)?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        )}
        <p>
          {complete
            ? "Try the problem again from a blank sheet in a few days. Check whether you can justify each step without the rubric."
            : "Compare each part against the worked solution. Only award credit for steps in your own work."}
        </p>
        <div className="flex gap-5 flex-wrap">
          {!complete && (
            <a
              className="more"
              href={"#part-" + "ABCD"[parts.findIndex((_, i) => !attempts?.[i]?.credit)]}
            >
              Next unscored part <ArrowRight size={15} />
            </a>
          )}
          {complete && next && (
            <Link className="more" href={"/practice/written/" + next.slug}>
              {next.title} <ArrowRight size={15} />
            </Link>
          )}
          <Link className="more" href="/practice/written">
            All written problems
          </Link>
        </div>
      </section>
    </>
  );
}
