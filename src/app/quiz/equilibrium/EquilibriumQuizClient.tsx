"use client";

import { useState } from "react";
import { equilibriumQuizQuestions } from "../../../../content/problems/equilibrium-quiz";
import { MathText } from "@/components/MathText";
import { gradeMcAnswer, gradeNumericAnswer } from "@/lib/grading";
import { useProgress } from "@/components/ProgressProvider";
import Link from "next/link";

export function EquilibriumQuizClient() {
  const { setQuizResult } = useProgress();
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [response, setResponse] = useState("");

  const q = equilibriumQuizQuestions[idx];

  function submit() {
    let ok = false;
    if (q.type === "mc") ok = gradeMcAnswer(response, String(q.answer));
    else
      ok = gradeNumericAnswer(response, Number(q.answer), {
        tolerance: q.tolerance,
        answerUnit: q.answerUnit,
      }).correct;
    const newScore = ok ? score + 1 : score;
    if (idx + 1 >= equilibriumQuizQuestions.length) {
      setScore(newScore);
      setQuizResult("equilibrium-mastery", newScore, equilibriumQuizQuestions.length);
      setDone(true);
    } else {
      setScore(newScore);
      setIdx(idx + 1);
      setResponse("");
    }
  }

  if (done) {
    return (
      <div>
        <h1 className="text-2xl font-semibold">Equilibrium mastery quiz</h1>
        <p className="mt-4 text-lg">
          Score: {score} / {equilibriumQuizQuestions.length}
        </p>
        <Link href="/lessons/le-chatelier" className="mt-4 inline-block text-accent hover:underline">
          Review Le Châtelier lesson
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Equilibrium mastery quiz</h1>
      <p className="mt-2 text-sm text-neutral-600">
        Question {idx + 1} of {equilibriumQuizQuestions.length}
      </p>
      <div className="mt-6 rounded-md border border-neutral-200 p-5">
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
                      checked={response === letter}
                      onChange={() => setResponse(letter)}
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
            className="mt-4 w-full max-w-xs rounded border border-neutral-300 px-3 py-2"
            value={response}
            onChange={(e) => setResponse(e.target.value)}
          />
        )}
        <button
          type="button"
          disabled={!response}
          onClick={submit}
          className="mt-4 rounded bg-accent px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          {idx + 1 === equilibriumQuizQuestions.length ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}