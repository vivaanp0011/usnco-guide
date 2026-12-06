/** Grade numeric answers with relative/absolute tolerance and optional units. */
export function gradeNumericAnswer(
  userInput: string,
  expected: number,
  options?: {
    tolerance?: number;
    answerUnit?: string;
    requireUnit?: boolean;
  },
): { correct: boolean; feedback: string } {
  const trimmed = userInput.trim().slice(0, 200);
  if (!trimmed) {
    return { correct: false, feedback: "Enter a numerical value." };
  }

  const unit = options?.answerUnit?.trim();
  const requireUnit = options?.requireUnit ?? Boolean(unit);

  let valueStr = trimmed;
  let userUnit: string | undefined;

  const parts = trimmed.split(/\s+/);
  if (parts.length >= 2 && Number.isNaN(Number(parts[0]))) {
    return {
      correct: false,
      feedback: "Use the form: number followed by unit (e.g. 1.2 mol).",
    };
  }
  if (parts.length >= 2) {
    valueStr = parts[0];
    userUnit = parts.slice(1).join(" ");
  }

  const value = Number(valueStr);
  if (Number.isNaN(value)) {
    return { correct: false, feedback: "Could not parse a number from your answer." };
  }

  if (requireUnit && unit) {
    if (!userUnit) {
      return { correct: false, feedback: `Include the unit (${unit}).` };
    }
    if (!unitsMatch(userUnit, unit)) {
      return {
        correct: false,
        feedback: `Unit should match ${unit} (powers and common aliases accepted).`,
      };
    }
  }

  const tol = options?.tolerance ?? Math.max(Math.abs(expected) * 0.01, 1e-6);
  const diff = Math.abs(value - expected);
  const correct = diff <= tol;
  return {
    correct,
    feedback: correct
      ? "Correct."
      : `Not quite. Expected about ${formatNum(expected)}${unit ? ` ${unit}` : ""} (±${formatNum(tol)}).`,
  };
}

export function gradeMcAnswer(userLetter: string, expected: string): boolean {
  return userLetter.trim().toUpperCase() === expected.trim().toUpperCase();
}

function unitsMatch(a: string, b: string): boolean {
  const norm = (u: string) =>
    u
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/liter/g, "l")
      .replace(/litre/g, "l")
      .replace(/moles/g, "mol");
  return norm(a) === norm(b);
}

function formatNum(n: number): string {
  if (Math.abs(n) >= 1000 || (Math.abs(n) < 0.01 && n !== 0)) {
    return n.toExponential(2);
  }
  const rounded = Math.round(n * 1000) / 1000;
  return String(rounded);
}