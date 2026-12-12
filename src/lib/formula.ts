import { elements, type ChemicalElement } from "../../content/elements";

type Atom = { element: ChemicalElement; factors: number[] };
type Term = {
  element: ChemicalElement;
  factors: number[][];
  count: number;
  contribution: number | null;
};
type Formula = { formula: string; terms: Term[]; total: number | null };
const symbols = new Map(elements.map((e) => [e.symbol, e]));
const digits = "₀₁₂₃₄₅₆₇₈₉";
const maxAtoms = 1_000_000;

function error(message: string): never {
  throw new Error(message);
}

/** Parse one neutral formula unit. Keep each occurrence so students see how
 * nested groups and hydrate coefficients contribute to the final count. */
export function analyzeFormula(input: string): Formula {
  const raw = input.trim();
  if (!raw) error("Enter a formula, such as Ca(OH)2.");
  if (raw.length > 120) error("Use a formula with at most 120 characters.");
  const source = raw
    .replace(/[₀-₉]/g, (c) => String(digits.indexOf(c)))
    .replace(/\s*[·⋅∙]\s*/g, "·")
    .replace(/\.(?=\d*H2O$)/, "·");
  if (/\s/.test(source)) error("Remove spaces between the symbols and subscripts.");
  if (/[+−⁺⁻=\-]/.test(source))
    error("Enter a single neutral formula. Leave off charges, reaction arrows and state labels.");
  if (source.includes("."))
    error(
      "Use whole-number subscripts. For a hydrate, separate the water with a middle dot, as in CuSO4·5H2O.",
    );
  if (/^\d/.test(source))
    error("Enter one formula unit. Leave off any coefficient from a balanced equation.");
  let pos = 0;
  function multiple() {
    const start = pos;
    while (pos < source.length && /[0-9]/.test(source[pos])) pos++;
    if (start === pos) return 1;
    const text = source.slice(start, pos);
    if (text[0] === "0" || text.length > 3)
      error("Use subscripts from 1 to 999 without leading zeros.");
    return Number(text);
  }
  function scale(items: Atom[], count: number) {
    if (count > 1) for (const item of items) item.factors.push(count);
  }
  function group(end: string, depth: number): Atom[] {
    if (depth > 6) error("Use at most six nested groups.");
    const entries: Atom[] = [];
    while (pos < source.length) {
      const c = source[pos];
      if (c === "·" && !end) break;
      if (c === ")" || c === "]") {
        if (c !== end)
          error(
            "The closing " + c + " at character " + (pos + 1) + " has no matching opening bracket.",
          );
        if (!entries.length) error("Include an element inside each pair of brackets.");
        pos++;
        return entries;
      }
      if (c === "(" || c === "[") {
        pos++;
        const inner = group(c === "(" ? ")" : "]", depth + 1);
        scale(inner, multiple());
        entries.push(...inner);
      } else {
        if (!/[A-Z]/.test(c))
          error(
            "Start each element symbol with a capital letter. Check character " + (pos + 1) + ".",
          );
        pos++;
        const symbol = c + (pos < source.length && /[a-z]/.test(source[pos]) ? source[pos++] : "");
        const element = symbols.get(symbol);
        if (!element)
          error(
            "No element has the symbol “" +
              symbol +
              "”. Check the capitalization. For example, Co and CO mean different things.",
          );
        const count = multiple();
        entries.push({ element, factors: [count] });
      }
    }
    if (end) error("A group is missing its closing " + end + ".");
    if (!entries.length) error("Each part of the formula needs an element.");
    return entries;
  }
  const atoms = group("", 0);
  while (pos < source.length) {
    pos++; // middle dot
    const coefficient = multiple();
    const component = group("", 0);
    scale(component, coefficient);
    atoms.push(...component);
  }

  const parts = new Map<string, Term>();
  let n = 0;
  for (const { element, factors } of atoms) {
    const row = parts.get(element.symbol) ?? {
      element,
      factors: [] as number[][],
      count: 0,
      contribution: null,
    };
    const amount = factors.reduce((a, b) => a * b, 1);
    n += amount;
    if (!Number.isSafeInteger(n) || n > maxAtoms)
      error("This formula is too large. Check the group multipliers.");
    row.count += amount;
    row.factors.push(factors);
    // All tabulated masses are exact to at most three decimal places as printed.
    row.contribution =
      element.mass === null ? null : (Math.round(Number(element.mass) * 1000) * row.count) / 1000;
    parts.set(element.symbol, row);
  }
  const terms = [...parts.values()];
  const total = terms.some((t) => t.contribution === null)
    ? null
    : terms.reduce((sum, t) => sum + Math.round(t.contribution! * 1000), 0) / 1000;
  return { formula: source, terms, total };
}
