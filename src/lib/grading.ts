const NUMERIC_TOKEN_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;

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
  const trimmed = userInput.trim().slice(0, 200).replace(/−/g, "-");
  if (!trimmed) {
    return { correct: false, feedback: "Enter a numerical value." };
  }

  const unit = options?.answerUnit?.trim();
  const requireUnit = options?.requireUnit ?? Boolean(unit);

  let valueStr = trimmed;
  let userUnit: string | undefined;

  const parts = trimmed.split(/\s+/);
  if (parts.length >= 2) {
    if (!NUMERIC_TOKEN_RE.test(parts[0])) {
      return {
        correct: false,
        feedback: "Use the form: number followed by unit (e.g. 1.2 M or 5.9e-5).",
      };
    }
    valueStr = parts[0];
    userUnit = parts.slice(1).join(" ");
  } else if (!NUMERIC_TOKEN_RE.test(valueStr)) {
    return {
      correct: false,
      feedback: "Enter a finite decimal or scientific number (e.g. 0.02 or 5.9e-5).",
    };
  }

  const value = Number(valueStr);
  if (!Number.isFinite(value)) {
    return {
      correct: false,
      feedback: "Enter a finite number (values like Infinity or NaN are not accepted).",
    };
  }

  if (userUnit && unit && !unitsMatch(userUnit, unit)) {
    return {
      correct: false,
      feedback: `Unit does not match ${unit}. Accepted forms include ${unit} and equivalent notation (for example, mol/L or mol L^-1 for M).`,
    };
  }

  if (requireUnit && unit && !userUnit) {
    return { correct: false, feedback: `Include the unit (${unit}).` };
  }

  const tol = options?.tolerance ?? Math.max(Math.abs(expected) * 0.01, 1e-6);
  const diff = Math.abs(value - expected);
  const correct = diff <= tol;
  return {
    correct,
    feedback: correct
      ? "Correct. Compare your steps with the worked solution if you want to verify."
      : "Not quite. Check your setup, sign, or rounding, or open a hint or the worked solution.",
  };
}

export function gradeMcAnswer(userLetter: string, expected: string): boolean {
  return userLetter.trim().toUpperCase() === expected.trim().toUpperCase();
}

function normalizeUnit(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/⁻¹/g, "^-1")
    .replace(/⁻²/g, "^-2")
    .replace(/⁻³/g, "^-3")
    .replace(/¹/g, "^1")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/[·*×]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Preserve case distinction for molarity ("M") vs meters/molality ("m")
  if (cleaned === "M") return "mol/L";

  const compact = cleaned
    .toLowerCase()
    .replace(/\bliter(s)?\b/g, "l")
    .replace(/\blitre(s)?\b/g, "l")
    .replace(/\bmolar\b/g, "mol/l")
    .replace(/\bmoles\b/g, "mol")
    .replace(/\bmole\b/g, "mol")
    .replace(/\s+/g, "");

  // Common chemistry unit equivalences
  if (
    compact === "mol/l" ||
    compact === "moll^-1" ||
    compact === "mol/dm^3" ||
    compact === "mol/dm3" ||
    compact === "moldm^-3"
  ) {
    return "mol/L";
  }

  if (compact === "kj/mol" || compact === "kjmol^-1") return "kJ/mol";
  if (compact === "j/mol" || compact === "jmol^-1") return "J/mol";
  if (compact === "g/mol" || compact === "gmol^-1") return "g/mol";
  if (compact === "1/s" || compact === "s^-1" || compact === "sec^-1") return "s^-1";

  // Keep original case for single-letter SI/unit symbols like "m" vs "M", "K", "L", "g", "s"
  if (/^[a-zA-Z]$/.test(cleaned)) {
    return cleaned === "l" ? "L" : cleaned;
  }

  return compact;
}

export function unitsMatch(a: string, b: string): boolean {
  return normalizeUnit(a) === normalizeUnit(b);
}