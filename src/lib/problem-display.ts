import { CURATED_PROBLEM_TITLES } from "../../content/problem-titles";
import type { Problem } from "./types";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻";
function toSup(num: string): string {
  return num
    .split("")
    .map((c) => (c === "-" ? "⁻" : SUP[Number(c)] ?? c))
    .join("");
}

/** Strip LaTeX to readable plain text for short previews (keeps chemistry readable). */
export function latexToPlainPreview(input: string): string {
  let s = input.replace(/\*\*/g, "");
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_, tex) => ` ${simplifyTex(tex)} `);
  s = s.replace(/\$([^$\n]+?)\$/g, (_, tex) => simplifyTex(tex));
  return s.replace(/\s+/g, " ").trim();
}

const SUB: Record<string, string> = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "-": "₋",
};

function simplifyTex(tex: string): string {
  let s = tex
    .replace(/\\times\s*10\s*\^\{?(-?\d+)\}?/g, (_, e) => `×10${toSup(e)}`)
    .replace(/\\cdot\s*10\s*\^\{?(-?\d+)\}?/g, (_, e) => `×10${toSup(e)}`)
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\rightleftharpoons/g, "⇌")
    .replace(/\\leftrightarrow/g, "⇌")
    .replace(/\\rightarrow/g, "→")
    .replace(/\\approx/g, "≈")
    .replace(/\\times/g, "×")
    .replace(/\\dfrac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
    .replace(/\\log/g, "log")
    .replace(/\\ln/g, "ln")
    .replace(/\\,/g, " ")
    .replace(/\\;|\\:|\\quad|\\qquad/g, " ")
    .replace(/\\circ/g, "°")
    .replace(/\\cdot/g, "·")
    .replace(/\\\\/g, " ");
  s = s.replace(/_\{([^}]+)\}/g, (_, sub) =>
    [...sub].map((c) => SUB[c] ?? c).join(""),
  );
  s = s.replace(/_([0-9+-])/g, (_, c) => SUB[c] ?? c);
  s = s.replace(/[{}\\^]/g, "");
  return s.replace(/\s+/g, " ").trim();
}

function trimTitleWords(text: string, max = 56): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return sp > 28 ? cut.slice(0, sp) : cut;
}

export function problemTitle(problem: Problem): string {
  const curated = CURATED_PROBLEM_TITLES[problem.id];
  if (curated) return curated;
  return trimTitleWords(latexToPlainPreview(problem.question));
}

export function hasCuratedTitle(id: string): boolean {
  return Boolean(CURATED_PROBLEM_TITLES[id]);
}

export function problemPreviewForList(problem: Problem, maxLen = 140): string {
  const plain = latexToPlainPreview(problem.question);
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen - 1)}…`;
}

function normalizeForCompare(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Show list preview only when it adds detail beyond the curated title. */
export function shouldShowProblemPreview(problem: Problem): boolean {
  const title = normalizeForCompare(problemTitle(problem));
  const preview = normalizeForCompare(latexToPlainPreview(problem.question));
  if (!preview || preview === title) return false;
  if (preview.startsWith(title) && preview.length < title.length + 24) return false;
  return true;
}

export function parseDifficultyParam(
  raw: string | null,
): "all" | import("./types").Difficulty {
  if (!raw || raw === "all") return "all";
  const n = Number(raw);
  if (n >= 1 && n <= 5 && Number.isInteger(n)) return n as import("./types").Difficulty;
  return "all";
}