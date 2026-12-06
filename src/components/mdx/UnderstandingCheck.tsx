"use client";

import { useId, useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { MathText } from "@/components/MathText";
import { cn } from "@/lib/utils";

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
      <div className="my-6 border-y border-border py-4 text-sm text-muted-foreground">
        Understanding check is missing answer choices.
      </div>
    );
  }

  return (
    <div
      className="my-8 border-y border-foreground/25 py-6"
      data-check-id={groupId}
    >
      <p className="mb-2 font-mono text-xs text-muted-foreground">Check yourself</p>
      <div className="mb-4 text-prose text-foreground">
        <MathText>{question}</MathText>
      </div>
      <ul
        className="divide-y divide-border border-y border-border"
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
      >
        <span id={`${groupId}-label`} className="sr-only">
          {question}
        </span>
        {choices.map((choice, i) => {
          const letter = letters[i] ?? String(i);
          const inputId = `${groupId}-${letter}`;
          const isSelected = selected === letter;
          return (
            <li key={inputId}>
              <label
                htmlFor={inputId}
                className={cn(
                  "flex min-h-[44px] cursor-pointer items-start gap-3 px-3 py-2.5 transition-colors duration-150 focus-within:ring-2 focus-within:ring-inset",
                  isSelected
                    ? "bg-foreground text-background focus-within:ring-background"
                    : "text-foreground hover:bg-muted/60 focus-within:ring-foreground",
                )}
              >
                <input
                  type="radio"
                  name={groupId}
                  id={inputId}
                  value={letter}
                  checked={isSelected}
                  onChange={() => {
                    setSelected(letter);
                    setRevealed(false);
                  }}
                  className="sr-only"
                />
                <span
                  className={cn(
                    "mt-0.5 font-mono text-xs font-medium",
                    isSelected ? "text-background/80" : "text-muted-foreground",
                  )}
                >
                  {letter}.
                </span>
                <span className="text-ui leading-relaxed">
                  <MathText inline>{choice}</MathText>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="mt-4">
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
          onClick={() => setRevealed(true)}
          disabled={!selected}
        >
          Check answer
        </button>
      </div>
      {revealed && selected && (
        <div
          role="status"
          className={cn(
            "mt-4 flex items-start gap-2.5 border px-4 py-3 text-ui leading-relaxed",
            correct
              ? "border-foreground bg-muted/40 text-foreground"
              : "border-dashed border-muted-foreground text-muted-foreground",
          )}
        >
          {correct ? (
            <Check className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
          ) : (
            <X className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
          )}
          <div>
            <span className="font-medium text-foreground">
              {correct ? "Correct. " : "Not quite. "}
            </span>
            <MathText inline>{explanation}</MathText>
          </div>
        </div>
      )}
    </div>
  );
}