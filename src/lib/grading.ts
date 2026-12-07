const NUMERIC_AND_UNIT_RE =
  /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:\s*(.*))?$/i;

export type NumericGradeResult = {
  correct: boolean;
  feedback: string;
  /** True when the input could not be parsed as a valid number/unit format. */
  invalidFormat?: boolean;
};

/** Grade numeric answers with relative/absolute tolerance and optional units. */
export function gradeNumericAnswer(
  userInput: string,
  expected: number,
  options?: {
    tolerance?: number;
    answerUnit?: string;
    requireUnit?: boolean;
  },
): NumericGradeResult {
  const trimmed = userInput.trim().slice(0, 200).replace(/−/g, "-");
  if (!trimmed) {
    return { correct: false, invalidFormat: true, feedback: "Enter a numerical value." };
  }

  if (trimmed.includes(",")) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: "Use a decimal point without commas (for example, 1370 or 0.02).",
    };
  }

  const unit = options?.answerUnit?.trim();
  const requireUnit = options?.requireUnit ?? Boolean(unit);

  const match = NUMERIC_AND_UNIT_RE.exec(trimmed);
  if (!match) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: unit
        ? `Enter a finite decimal or scientific number (e.g. 0.02 or 1.6 ${unit}).`
        : "Enter a finite decimal or scientific number (e.g. 0.02 or 5.9e-5).",
    };
  }

  const valueStr = match[1];
  const trailing = (match[2] ?? "").trim();

  // Reject malformed scientific notation like "1.2e" or "1.2e+" where trailing starts with e/E
  if (/^e[+-]?(?:\d|$)/i.test(trailing)) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: "Check scientific notation format (for example, 5.9e-5).",
    };
  }

  const value = Number(valueStr);
  if (!Number.isFinite(value)) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: "Enter a finite number (values like Infinity or NaN are not accepted).",
    };
  }

  const userUnit = trailing || undefined;

  if (userUnit && !unit) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: "Enter only the numerical value (no unit or extra text needed for this question).",
    };
  }

  if (userUnit && unit && !unitsMatch(userUnit, unit)) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: `Unit does not match ${unit}. Accepted forms include ${unit} and equivalent notation (for example, mol/L or mol L^-1 for M).`,
    };
  }

  if (requireUnit && unit && !userUnit) {
    return {
      correct: false,
      invalidFormat: true,
      feedback: `Include the unit (${unit}).`,
    };
  }

  const tol = options?.tolerance ?? Math.max(Math.abs(expected) * 0.01, 1e-6);
  const diff = Math.abs(value - expected);
  const correct = diff <= tol;
  return {
    correct,
    invalidFormat: false,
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
    .replace(/\bmilliliter(s)?\b/g, "ml")
    .replace(/\bmillilitre(s)?\b/g, "ml")
    .replace(/\bmolar\b/g, "mol/l")
    .replace(/\bmoles\b/g, "mol")
    .replace(/\bmole\b/g, "mol")
    .replace(/\bgrams?\b/g, "g")
    .replace(/\batmospheres?\b/g, "atm")
    .replace(/\bseconds?\b/g, "s")
    .replace(/\bsec\b/g, "s")
    .replace(/\bminutes?\b/g, "min")
    .replace(/\bvolts?\b/g, "v")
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
  if (compact === "1/s" || compact === "s^-1") return "s^-1";
  if (compact === "ml") return "mL";
  if (compact === "kj") return "kJ";

  // Keep original case for single-letter SI/unit symbols like "m" vs "M", "K", "L", "g", "s"
  if (/^[a-zA-Z]$/.test(cleaned)) {
    if (cleaned === "l") return "L";
    if (cleaned === "v") return "V";
    return cleaned;
  }

  return compact;
}

export function unitsMatch(a: string, b: string): boolean {
  return normalizeUnit(a) === normalizeUnit(b);
}