/**
 * Difficulty rubric (1–5) used across lessons and problems.
 * 1 — recall one fact or one-step plug-in
 * 2 — routine multi-step (stoich, gas law, Lewis)
 * 3 — connects two ideas or mild algebra (ICE, Q vs K)
 * 4 — competition-style synthesis, quadratic, multi-concept
 * 5 — national free-response depth or long chains
 */
export const difficultyRubric: Record<number, string> = {
  1: "Recall or single-step calculation",
  2: "Routine procedure with clear method",
  3: "Standard exam problem; moderate algebra",
  4: "Multi-step or easy to mis-set up",
  5: "National-level synthesis",
};