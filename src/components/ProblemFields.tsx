"use client";

import { MathText } from "./MathText";
import type { Problem } from "@/lib/types";

export function ProblemFields({
  problem,
  value,
  setValue,
  locked = false,
}: {
  problem: Problem;
  value: string;
  setValue: (v: string) => void;
  locked?: boolean;
}) {
  return (
    <fieldset className="problem-fields" disabled={locked}>
      <legend>
        <MathText inline>{problem.question}</MathText>
      </legend>
      {problem.type === "mc" ? (
        <div className="answer-choices">
          {problem.choices?.map((choice, i) => {
            const letter = String.fromCharCode(65 + i);
            return (
              <label key={letter}>
                <input
                  type="radio"
                  name={problem.id}
                  value={letter}
                  checked={value === letter}
                  onChange={() => setValue(letter)}
                  className="sr-only"
                />
                <span className="choice-letter">{letter}</span>
                <MathText inline>{choice}</MathText>
              </label>
            );
          })}
        </div>
      ) : (
        <div>
          <label className="flex flex-wrap items-center gap-3">
            <span className="sr-only">
              Your answer{problem.answerUnit ? " in " + problem.answerUnit : ""}
            </span>
            <input
              type="text"
              autoComplete="off"
              spellCheck={false}
              className="ui-input w-56 max-w-full"
              maxLength={120}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter a number"
              aria-describedby={"format-" + problem.id}
            />
            {problem.answerUnit && !problem.requireUnit && <span>{problem.answerUnit}</span>}
          </label>
          <p id={"format-" + problem.id} className="text-ui-meta text-muted-foreground mt-2">
            {problem.requireUnit ? "Include the unit " + problem.answerUnit + ". " : ""}
            Scientific notation works too, e.g. 1.2e-3 or 1.2 × 10⁻³.
          </p>
        </div>
      )}
    </fieldset>
  );
}

export function AnswerText({ problem, value }: { problem: Problem; value: string }) {
  const choice = problem.type === "mc" && problem.choices?.[value.charCodeAt(0) - 65];
  return choice ? (
    <>
      {value}. <MathText inline>{choice}</MathText>
    </>
  ) : (
    <>{value || "Skipped"}</>
  );
}

export function ProblemSolution({ problem }: { problem: Problem }) {
  return (
    <section className="problem-solution">
      <h4>Worked solution</h4>
      <p className="solution-key">
        <span>Answer</span> <AnswerText problem={problem} value={String(problem.answer)} />{" "}
        {problem.answerUnit}
      </p>
      <MathText>{problem.solution}</MathText>
      {problem.commonWrongApproaches && (
        <div className="common-mistake">
          <strong>Watch for this</strong>
          <MathText>{problem.commonWrongApproaches}</MathText>
        </div>
      )}
    </section>
  );
}
