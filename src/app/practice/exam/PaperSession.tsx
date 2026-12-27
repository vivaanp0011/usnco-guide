"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock3,
  Flag,
  RotateCcw,
  X,
} from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { examIds, minutesFor, paperSections, scoreSheet, secondsLeft } from "@/lib/paper-practice";
import type { ExamId, ExamSheet } from "@/lib/types";
import {
  lessonForQuestion,
  papers,
  paperUrl,
  questionAnchor,
} from "../../../../content/exam-practice";
import { getLessonBySlug } from "../../../../content/curriculum";

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function usePaper() {
  const [id, setId] = useState<ExamId>("local");
  useEffect(() => {
    function sync() {
      const raw = new URLSearchParams(window.location.search).get("paper");
      setId(examIds.find((item) => item === raw) ?? "local");
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function select(next: ExamId) {
    window.history.replaceState(null, "", "/practice/exam?paper=" + next);
    setId(next);
  }
  return { id, select };
}

export function PaperSession() {
  const { id, select } = usePaper();
  const { progress, hydrated, saveSheet } = useProgress();
  const sheet = progress.examSheets?.[id];
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Choose a paper">
        {examIds.map((item) => {
          const entry = progress.examSheets?.[item];
          return (
            <button
              className="pill-btn"
              key={item}
              aria-pressed={item === id}
              onClick={() => select(item)}
            >
              {papers[item].label}
              {entry &&
                (entry.finishedAt ? (
                  <Check size={16} aria-label="Finished" />
                ) : (
                  <Clock3 size={15} aria-label="In progress" />
                ))}
            </button>
          );
        })}
      </div>
      {hydrated ? (
        <Session key={id} id={id} sheet={sheet} save={(value) => saveSheet(id, value)} />
      ) : (
        <p role="status">Loading your answer sheet…</p>
      )}
    </>
  );
}

function Session({
  id,
  sheet,
  save,
}: {
  id: ExamId;
  sheet?: ExamSheet;
  save: (value: ExamSheet) => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  const [timed, setTimed] = useState(true);
  const [confirm, setConfirm] = useState<"finish" | "replace">();
  const top = useRef<HTMLDivElement>(null);
  const active = sheet && !sheet.finishedAt;
  const remaining = sheet && secondsLeft(id, sheet, now);
  const expired = sheet?.timed && remaining === 0;
  const complete = sheet?.finishedAt || expired;
  const answered = sheet ? sheet.answers.replaceAll("-", "").length : 0;

  useEffect(() => {
    if (!active || !sheet?.timed) return;
    function refresh() {
      setNow(Date.now());
    }
    refresh();
    const interval = window.setInterval(refresh, 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [active, sheet?.timed]);

  useEffect(() => {
    if (sheet && !sheet.finishedAt && expired) {
      save({ ...sheet, finishedAt: sheet.startedAt + minutesFor(id) * 60000 });
      setConfirm(undefined);
    }
  }, [sheet, expired, id, save]);

  function start() {
    const startTime = Date.now();
    save({ startedAt: startTime, answers: "-".repeat(60), flagged: [], timed });
    setNow(startTime);
    setConfirm(undefined);
    top.current?.focus();
  }
  function update(values: Partial<ExamSheet>) {
    if (!sheet || !active || (sheet.timed && !secondsLeft(id, sheet, Date.now()))) return;
    save({ ...sheet, ...values });
    setConfirm(undefined);
  }
  function finish() {
    update({ finishedAt: Date.now() });
    top.current?.focus();
  }
  const setup = !sheet || confirm === "replace";
  return (
    <>
      <div className="paper-toolbar" ref={top} tabIndex={-1}>
        <div>
          <strong>{papers[id].label}</strong>
          {active && !expired ? (
            <span>
              {answered} / 60 answered · {sheet.flagged.length} flagged
            </span>
          ) : (
            <span>60 questions · {minutesFor(id)} min</span>
          )}
        </div>
        {active && sheet.timed && (
          <span role="timer" className={(remaining ?? 0) <= 300 ? "text-destructive" : ""}>
            <Clock3 size={17} />
            {clock(remaining ?? 0)}
          </span>
        )}
        <a className="action" href={paperUrl(id)} target="_blank" rel="noreferrer">
          Open ACS paper <ArrowUpRight size={16} />
        </a>
      </div>
      {setup && (
        <section className="paper-setup activity-panel">
          <h2 className="section-heading">
            {sheet ? "Start a fresh attempt?" : "Before you start"}
          </h2>
          <p>
            {sheet
              ? "Starting over replaces the saved result for this paper only."
              : "The answer key is at the back of the PDF. Leave it covered until you finish. Use the flag next to a question to mark a guess."}
          </p>
          <fieldset>
            <legend className="sr-only">Timing</legend>
            <label>
              <input name="timing" type="radio" checked={timed} onChange={() => setTimed(true)} />{" "}
              Timed · {minutesFor(id)} minutes
            </label>
            <label>
              <input name="timing" type="radio" checked={!timed} onChange={() => setTimed(false)} />{" "}
              Untimed
            </label>
          </fieldset>
          <p>
            {timed
              ? "The timer keeps running if you switch tabs or close this page. When time runs out, your answers lock."
              : "Work at your own pace. Return to this browser to continue later."}{" "}
            Your answers are saved on this device as you go.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="action main" onClick={start}>
              {sheet ? "Replace and start" : "Start paper"} <ArrowRight size={17} />
            </button>
            {sheet && (
              <button className="action" onClick={() => setConfirm(undefined)}>
                Cancel
              </button>
            )}
          </div>
        </section>
      )}
      {sheet &&
        !setup &&
        (complete ? (
          <Results
            id={id}
            sheet={sheet}
            again={() => {
              setConfirm("replace");
              top.current?.focus();
            }}
          />
        ) : (
          <>
            <nav aria-label="Jump to question group" className="paper-nav">
              {paperSections.map((part, i) => (
                <a key={part[0]} href={"#q-" + (i * 6 + 1)}>
                  {i * 6 + 1}–{i * 6 + 6}
                </a>
              ))}
            </nav>
            <div className="paper-groups">
              {paperSections.map(([topic], i) => (
                <section key={topic} id={"q-" + (i * 6 + 1)}>
                  <h2>
                    Questions {i * 6 + 1}–{i * 6 + 6}
                  </h2>
                  {Array.from({ length: 6 }, (_, j) => {
                    const n = 6 * i + j + 1;
                    const selected = sheet.answers[n - 1];
                    const flagged = sheet.flagged.includes(n);
                    return (
                      <div className="paper-row" key={n} id={"answer-" + n}>
                        <span>{n}</span>
                        <div role="group" aria-label={"Answer question " + n}>
                          {["A", "B", "C", "D"].map((letter) => (
                            <button
                              key={letter}
                              aria-pressed={selected === letter}
                              aria-label={"Question " + n + ", " + letter}
                              onClick={() =>
                                update({
                                  answers:
                                    sheet.answers.slice(0, n - 1) +
                                    (selected === letter ? "-" : letter) +
                                    sheet.answers.slice(n),
                                })
                              }
                            >
                              {letter}
                            </button>
                          ))}
                        </div>
                        <button
                          className="icon-btn"
                          aria-label={"Flag question " + n}
                          aria-pressed={flagged}
                          onClick={() =>
                            update({
                              flagged: flagged
                                ? sheet.flagged.filter((x) => x !== n)
                                : [...sheet.flagged, n],
                            })
                          }
                        >
                          <Flag size={17} fill={flagged ? "currentColor" : "none"} />
                        </button>
                      </div>
                    );
                  })}
                </section>
              ))}
            </div>
            <section className="activity-panel mt-6">
              <h2 className="section-heading">{answered} of 60 answered</h2>
              <p className="my-3 text-muted-foreground">
                {60 - answered} blank · {sheet.flagged.length} flagged
              </p>
              {sheet.flagged.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {sheet.flagged
                    .slice()
                    .sort((a, b) => a - b)
                    .map((n) => (
                      <a key={n} className="pill-btn" href={"#answer-" + n}>
                        <Flag size={13} /> Q{n}
                      </a>
                    ))}
                </div>
              )}
              {confirm === "finish" ? (
                <>
                  <p className="mb-4">
                    Lock this sheet and check your answers? Unanswered questions earn no points.
                  </p>
                  <button className="action main mr-3" onClick={finish}>
                    Grade paper
                  </button>
                  <button className="action" onClick={() => setConfirm(undefined)}>
                    Keep working
                  </button>
                </>
              ) : (
                <button className="action main" onClick={() => setConfirm("finish")}>
                  Finish paper <ArrowRight size={16} />
                </button>
              )}
            </section>
          </>
        ))}
    </>
  );
}

function Results({ id, sheet, again }: { id: ExamId; sheet: ExamSheet; again: () => void }) {
  const { sections, score, blank } = scoreSheet(id, sheet);
  const expired = sheet.timed && secondsLeft(id, sheet, Date.now()) === 0;
  return (
    <>
      <section className="activity-panel mt-6">
        <h2 className="section-heading">{score} / 60 correct</h2>
        <p className="mt-2 font-semibold" role="status">
          {expired ? "Time’s up" : "Practice results"}
        </p>
        <p className="my-3 text-muted-foreground">
          {60 - score - blank} incorrect · {blank} blank · {sheet.flagged.length} flagged
        </p>
        <p>
          Open any subject to see your choices. Review flagged guesses even if you got them right.
          Each correct answer counts once here. Local sections determine nominations.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <a className="more" href={paperUrl(id, papers[id].key)} target="_blank" rel="noreferrer">
            Check the ACS key <ArrowUpRight size={16} />
          </a>
          <button className="more" onClick={again}>
            <RotateCcw size={15} />
            Retake paper
          </button>
        </div>
      </section>
      <section className="mt-9">
        <h2 className="section-heading mb-5">Breakdown by subject</h2>
        <div className="checklist score-list">
          {sections.map(({ label, score: points, rows, topic }) => (
            <details key={topic}>
              <summary>
                <span>{label}</span>
                <progress aria-label={label} max={6} value={points} />
                <small>{points} / 6</small>
                <ChevronDown size={16} />
              </summary>
              <ul>
                {rows.map((row) => {
                  const slug = lessonForQuestion(id, row.number);
                  return (
                    <li key={row.number}>
                      {row.correct ? (
                        <Check className="success-text" size={16} />
                      ) : (
                        <X className="text-destructive" size={16} />
                      )}
                      <strong>Q{row.number}</strong>
                      {row.flagged && <Flag size={14} aria-label="Flagged" />}
                      <span>
                        {row.answer === "-" ? "Blank" : "You chose " + row.answer}
                        {!row.correct && " · Key " + row.key}
                      </span>
                      {slug && (
                        <Link
                          className="link ml-auto"
                          href={"/lessons/" + slug + "#" + questionAnchor(id, row.number)}
                        >
                          {getLessonBySlug(slug)?.title}
                        </Link>
                      )}
                      {id === "previous" && row.number === 15 && (
                        <p className="paper-note">
                          Read “average molecular velocity” as average speed here. For a gas at
                          rest, the average velocity vector is zero, even though the molecules are
                          moving.
                        </p>
                      )}
                      {id === "national" && row.number === 45 && (
                        <p className="paper-note">
                          The melting temperatures printed here are in kelvin, despite the °C
                          labels. The order is unchanged. Compare the values in the lesson.
                        </p>
                      )}
                      {id === "previous" && row.number === 45 && (
                        <p className="paper-note">
                          The ACS key gives A. Photon energy is E = hf. In vacuum, ordinary photon
                          momentum p = hf/c is also proportional to frequency.
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap gap-4 px-5 py-4">
                <Link className="more" href={"/practice/" + topic}>
                  Practice this subject <ArrowRight size={14} />
                </Link>
                {topic === "equilibrium" && (
                  <Link className="more" href="/practice/acids">
                    Acids and solubility <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
