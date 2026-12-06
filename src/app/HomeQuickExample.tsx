"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lightbulb, X } from "lucide-react";
import { MathText } from "@/components/MathText";
import { cn } from "@/lib/utils";

const CHOICES = [
  "$K_c$ increases and equilibrium is reached faster.",
  "$K_c$ is unchanged and equilibrium is reached faster.",
  "$K_c$ decreases because activation energy is lower.",
  "Neither $K_c$ nor the time to reach equilibrium changes.",
];

const CORRECT_LETTER = "B";
const LETTERS = "ABCD";

export function HomeQuickExample() {
  const [selected, setSelected] = useState<string>("");
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const isCorrect = selected === CORRECT_LETTER;

  return (
    <div className="border-y border-border py-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs text-muted-foreground">Try one question</p>
          <h2 className="section-heading mt-2">See how practice works</h2>
          <p className="mt-3 text-ui text-muted-foreground">
            Every problem in the guide includes hints, answer checking, and a short worked
            explanation linked back to the underlying lesson.
          </p>
          <p className="mt-4 text-ui-meta text-muted-foreground">
            Related lesson:{" "}
            <Link href="/lessons/le-chatelier" className="link">
              Le Châtelier&apos;s principle
            </Link>
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="text-prose text-foreground">
            <MathText>
              A catalyst is added to a reversible gas-phase reaction at constant temperature. What
              happens to the equilibrium constant $K_c$ and the rate at which equilibrium is
              reached?
            </MathText>
          </div>

          <ul
            className="mt-4 divide-y divide-border border-y border-border"
            role="radiogroup"
            aria-label="Sample question choices"
          >
            {CHOICES.map((choice, idx) => {
              const letter = LETTERS[idx];
              const isSelected = selected === letter;
              return (
                <li key={letter}>
                  <label
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-start gap-3 px-3 py-2.5 transition-colors duration-150 focus-within:ring-2 focus-within:ring-inset",
                      isSelected
                        ? "bg-foreground text-background focus-within:ring-background"
                        : "text-foreground hover:bg-muted/60 focus-within:ring-foreground",
                    )}
                  >
                    <input
                      type="radio"
                      name="home-quick-example"
                      value={letter}
                      checked={isSelected}
                      onChange={() => {
                        setSelected(letter);
                        setChecked(false);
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

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!selected}
              onClick={() => setChecked(true)}
              className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
            >
              Check answer
            </button>
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              aria-expanded={showHint}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input px-3.5 text-sm text-foreground transition-colors hover:border-foreground"
            >
              <Lightbulb className="size-3.5" aria-hidden />
              {showHint ? "Hide hint" : "Hint"}
            </button>
            <Link
              href="/lessons/le-chatelier"
              className="link ml-auto inline-flex items-center gap-1 text-ui-meta"
            >
              Read the lesson
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>

          {showHint && (
            <p className="mt-4 border-y border-border bg-muted/40 px-4 py-3 text-ui text-foreground">
              <span className="font-mono text-xs font-medium text-muted-foreground">HINT · </span>A
              catalyst lowers the activation energy of the forward and reverse pathways by the exact
              same amount.
            </p>
          )}

          {checked && selected && (
            <div
              role="status"
              className={cn(
                "mt-4 flex items-start gap-2.5 border px-4 py-3 text-ui",
                isCorrect
                  ? "border-foreground bg-muted/50 text-foreground"
                  : "border-dashed border-muted-foreground text-muted-foreground",
              )}
            >
              {isCorrect ? (
                <Check className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden />
              ) : (
                <X className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
              )}
              <div>
                <span className="font-medium text-foreground">
                  {isCorrect ? "Correct. " : "Not quite. "}
                </span>
                <MathText inline>
                  {
                    "A catalyst increases $k_\\mathrm{fwd}$ and $k_\\mathrm{rev}$ by the same factor, so the ratio $K_c = k_\\mathrm{fwd}/k_\\mathrm{rev}$ stays constant while the system reaches equilibrium faster."
                  }
                </MathText>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
