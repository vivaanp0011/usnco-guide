"use client";

import { useId, useMemo, useState } from "react";
import { MathText } from "@/components/MathText";

type Props = {
  question: string;
  choices?: unknown;
  answer: string;
  explanation: string;
  id?: string;
};

function normalizeChoices(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((c) => String(c));
  }
  if (typeof raw === "string") {
    const t = raw.trim();
    if (t.startsWith("[")) {
      try {
        const parsed = JSON.parse(t) as unknown;
        if (Array.isArray(parsed)) return parsed.map(String);
      } catch {
        /* fall through */
      }
    }
    if (t.includes("|")) return t.split("|").map((s) => s.trim()).filter(Boolean);
    return [t];
  }
  return [];
}

function resolveAnswerKey(choices: string[], answer: string): string {
  const trimmed = answer.trim();
  if (trimmed.length === 1 && /[A-J]/i.test(trimmed)) return trimmed.toUpperCase();
  const idx = choices.findIndex(
    (c) => c.trim() === trimmed || c.includes(trimmed) || trimmed.includes(c),
  );
  if (idx >= 0) return "ABCDEFGHIJ"[idx];
  return trimmed.toUpperCase();
}

export function UnderstandingCheck({
  question,
  choices: rawChoices,
  answer,
  explanation,
  id: propId,
}: Props) {
  const reactId = useId();
  const groupId = propId ?? `uc-${reactId.replace(/:/g, "")}`;
  const choices = useMemo(() => normalizeChoices(rawChoices), [rawChoices]);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const letters = "ABCDEFGHIJ".split("").slice(0, Math.max(choices.length, 0));
  const answerKey = resolveAnswerKey(choices, answer);
  const correct = selected?.toUpperCase() === answerKey;

  if (choices.length === 0) {
    return (
      <div className="my-6 rounded-lg border border-amber-600/40 bg-amber-950/20 p-4 text-sm text-amber-200">
        Understanding check is missing answer choices. Report this on GitHub.
      </div>
    );
  }

  return (
    <div className="my-6 rounded-lg border border-border bg-card p-4" data-check-id={groupId}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Check yourself
      </p>
      <div className="mb-3 text-[1.0625rem] leading-7 text-foreground">
        <MathText>{question}</MathText>
      </div>
      <ul className="space-y-2" role="radiogroup" aria-labelledby={`${groupId}-label`}>
        <span id={`${groupId}-label`} className="sr-only">
          {question}
        </span>
        {choices.map((choice, i) => {
          const letter = letters[i] ?? String(i);
          const inputId = `${groupId}-${letter}`;
          return (
            <li key={inputId}>
              <label
                htmlFor={inputId}
                className="flex cursor-pointer gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
              >
                <input
                  type="radio"
                  name={groupId}
                  id={inputId}
                  value={letter}
                  checked={selected === letter}
                  onChange={() => {
                    setSelected(letter);
                    setRevealed(false);
                  }}
                  className="mt-1"
                />
                <span className="text-[1.0625rem] leading-7">
                  <span className="font-medium">{letter}.</span>{" "}
                  <MathText inline>{choice}</MathText>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="mt-3">
        <button
          type="button"
          className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onClick={() => setRevealed(true)}
          disabled={!selected}
        >
          Check answer
        </button>
      </div>
      {revealed && selected && (
        <p
          className={`mt-3 text-sm leading-6 ${correct ? "text-emerald-700 dark:text-emerald-400" : "text-amber-800 dark:text-amber-300"}`}
          role="status"
        >
          {correct ? "Correct. " : "Not quite. "}
          <MathText inline>{explanation}</MathText>
        </p>
      )}
    </div>
  );
}