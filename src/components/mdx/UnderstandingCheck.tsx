"use client";

import { useId, useState, type ReactNode } from "react";
import { CheckCircle2, Lightbulb } from "lucide-react";
import { MathText } from "@/components/MathText";
import { gradeNumericAnswer } from "@/lib/grading";

type CheckProps = {
  id: string;
  question: string;
  answer: string;
  explanation: string;
  hint?: string;
};

function CheckFrame({
  id,
  question,
  children,
  disabled,
  check,
  explanation,
  hint,
}: CheckProps & {
  children: ReactNode;
  disabled: boolean;
  check: () => { correct: boolean; error?: string };
}) {
  const [result, setResult] = useState<{ correct: boolean; error?: string }>();
  const [show, setShow] = useState(false);
  return (
    <form
      className="self-check"
      id={id}
      data-check-id={id}
      onChange={() => {
        setResult(undefined);
        setShow(false);
      }}
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled) setResult(check());
      }}
    >
      <div className="activity-label">
        Check your thinking
      </div>
      <fieldset>
        <legend>
          <MathText inline>{question}</MathText>
        </legend>
        {children}
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button className="action main" disabled={disabled} type="submit">
          Check answer
        </button>
        {result && !result.correct && !show && !result.error && (
          <button type="button" className="more" onClick={() => setShow(true)}>
            Show solution
          </button>
        )}
      </div>
      <div role="status" aria-live="polite">
        {result && (
          <div className={"check-feedback " + (result.correct ? "right" : "again")}>
            {result.correct ? <CheckCircle2 size={18} /> : <Lightbulb size={18} />}
            <div>
              <strong>
                {result.correct
                  ? "Correct. "
                  : result.error
                    ? "Check your entry. "
                    : show
                      ? "Solution. "
                      : "Try again. "}
              </strong>
              <MathText inline>
                {result.error ||
                  (result.correct || show
                    ? explanation
                    : (hint ?? "Review the example above, or reveal the reasoning."))}
              </MathText>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function Choices({
  name,
  options,
  selected,
  onSelect,
}: {
  name: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="answer-choices">
      {options.map((choice, i) => (
        <label key={i}>
          <input
            type="radio"
            name={name}
            checked={selected === i}
            onChange={() => onSelect(i)}
            className="sr-only"
          />
          <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
          <MathText inline>{choice}</MathText>
        </label>
      ))}
    </div>
  );
}

/** An ungraded guess made before the explanation. One try, then the short answer. */
export function Predict({
  question,
  choices,
  answer,
  explanation,
}: {
  question: string;
  choices: string;
  answer: string;
  explanation: string;
}) {
  const name = useId();
  const [selected, setSelected] = useState(-1);
  const [locked, setLocked] = useState(false);
  const correct = String.fromCharCode(65 + selected) === answer;
  return (
    <form
      className="self-check"
      data-predict
      onSubmit={(event) => {
        event.preventDefault();
        if (selected >= 0) setLocked(true);
      }}
    >
      <div className="activity-label">Predict before you read</div>
      <fieldset disabled={locked}>
        <legend>
          <MathText inline>{question}</MathText>
        </legend>
        <Choices
          name={name}
          options={choices.split("|").map((c) => c.trim())}
          selected={selected}
          onSelect={setSelected}
        />
      </fieldset>
      {!locked && (
        <button className="action main mt-4" disabled={selected < 0} type="submit">
          Lock in my guess
        </button>
      )}
      <div role="status" aria-live="polite">
        {locked && (
          <div className={"check-feedback " + (correct ? "right" : "again")}>
            {correct ? <CheckCircle2 size={18} /> : <Lightbulb size={18} />}
            <div>
              <strong>{correct ? "Good call. " : "The answer is " + answer + ". "}</strong>
              <MathText inline>{explanation}</MathText>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

export function UnderstandingCheck(props: CheckProps & { choices: string; feedback?: string }) {
  const { choices, answer, feedback, id } = props;
  const options = choices.split("|").map((c) => c.trim());
  const [selected, setSelected] = useState(-1);
  return (
    <CheckFrame
      {...props}
      disabled={selected < 0}
      check={() => ({ correct: String.fromCharCode(65 + selected) === answer })}
      hint={feedback?.split("|")[selected] || props.hint}
    >
      <Choices name={id} options={options} selected={selected} onSelect={setSelected} />
    </CheckFrame>
  );
}

export function NumericCheck(props: CheckProps & { unit?: string; tolerance: string }) {
  const [value, setValue] = useState("");
  const { unit, answer, tolerance } = props;

  return (
    <CheckFrame
      {...props}
      disabled={!value.trim()}
      check={() => {
        const result = gradeNumericAnswer(value, Number(answer), {
          tolerance: Number(tolerance),
          answerUnit: unit,
          requireUnit: false,
        });
        return {
          correct: result.correct,
          error: result.invalidFormat ? result.feedback : undefined,
        };
      }}
    >
      <label className="flex flex-wrap items-center gap-2 text-sm">
        <span className="sr-only">Your answer{unit ? " in " + unit : ""}</span>
        <input
          className="ui-input w-48 max-w-full"
          type="text"
          spellCheck={false}
          autoComplete="off"
          value={value}
          placeholder="Enter a number"
          onChange={(e) => setValue(e.target.value)}
          maxLength={80}
        />
        {unit}
      </label>
    </CheckFrame>
  );
}
