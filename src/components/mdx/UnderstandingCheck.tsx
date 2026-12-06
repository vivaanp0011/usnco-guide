"use client";

import { useState } from "react";
import { MathText } from "@/components/MathText";

type Props = {
  question: string;
  choices?: string[];
  answer: string;
  explanation: string;
};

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
  choices = [],
  answer,
  explanation,
}: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const letters = "ABCDEFGHIJ".split("").slice(0, choices.length);
  const answerKey = resolveAnswerKey(choices, answer);

  const correct = selected?.toUpperCase() === answerKey;

  return (
    <div className="my-6 rounded-md border border-neutral-200 bg-white p-4">
      <p className="mb-3 text-sm font-medium uppercase tracking-wide text-neutral-500">
        Understanding check
      </p>
      <div className="mb-3 text-neutral-900">
        <MathText>{question}</MathText>
      </div>
      <ul className="space-y-2" role="list">
        {choices.map((choice, i) => {
          const letter = letters[i];
          const id = `uc-${letter}`;
          return (
            <li key={letter}>
              <label className="flex cursor-pointer gap-2 rounded px-2 py-1 hover:bg-neutral-50">
                <input
                  type="radio"
                  name="understanding-check"
                  value={letter}
                  checked={selected === letter}
                  onChange={() => {
                    setSelected(letter);
                    setRevealed(false);
                  }}
                  className="mt-1"
                  id={id}
                />
                <span>
                  <span className="font-medium">{letter}.</span>{" "}
                  <MathText inline>{choice}</MathText>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => setRevealed(true)}
          disabled={!selected}
        >
          Check answer
        </button>
      </div>
      {revealed && selected && (
        <p
          className={`mt-3 text-sm ${correct ? "text-green-800" : "text-amber-900"}`}
          role="status"
        >
          {correct ? "Correct. " : "Not quite. "}
          <MathText inline>{explanation}</MathText>
        </p>
      )}
    </div>
  );
}