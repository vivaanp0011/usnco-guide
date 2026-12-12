import type { Problem, ProgressState } from "./types";

const week = 7 * 24 * 60 * 60 * 1000;

/** Select one item per subject, prioritizing mistakes and older work over recent successes. */
export function reviewSet(
  bank: Problem[],
  progress: ProgressState,
  previous: string[] = [],
  now = Date.now(),
  random = Math.random,
): Problem[] {
  const pool = bank.map((p) => {
    const attempt = progress.problemAttempts[p.id];
    const last = attempt ? Date.parse(attempt.lastAt) || 0 : 0;
    const priority =
      attempt && (!attempt.lastCorrect || attempt.solutionViewed)
        ? 0
        : attempt && now - last >= week
          ? 1
          : progress.revisitTopics.includes(p.topic) && !attempt
            ? 2
            : !attempt && p.difficulty <= 3
              ? 3
              : !attempt
                ? 4
                : 5;
    return { p, rank: priority + (previous.includes(p.id) ? 10 : 0), last, tie: random() };
  });
  pool.sort((a, b) => a.rank - b.rank || a.last - b.last || a.tie - b.tie);
  const selected: Problem[] = [];
  for (const { p } of pool) {
    if (selected.some((item) => item.topic === p.topic)) continue;
    selected.push(p);
    if (selected.length === 5) break;
  }
  return selected;
}
