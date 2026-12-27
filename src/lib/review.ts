import type { Problem, ProgressState } from "./types";

const day = 24 * 60 * 60 * 1000;
/** Days to wait after each consecutive unassisted success on a different day. */
const gaps = [1, 3, 7, 16, 35];

type Attempt = ProgressState["problemAttempts"][string];

/** Repeats within one day don't lengthen the gap. */
export function nextStreak(
  prev: Attempt | undefined,
  correct: boolean,
  assisted: boolean,
  now: Date,
) {
  if (!correct || assisted) return 0;
  // Records saved before streaks existed waited seven days, the third gap.
  const streak = prev ? (prev.streak ?? (prev.lastCorrect && !prev.solutionViewed ? 3 : 0)) : 0;
  const sameDay = prev && new Date(prev.lastAt).toDateString() === now.toDateString();
  return sameDay && streak ? streak : Math.min(streak + 1, gaps.length);
}

function isDue(attempt: Attempt, last: number, now: number) {
  return now - last >= gaps[(attempt.streak || 3) - 1] * day;
}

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
        : attempt && isDue(attempt, last, now)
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
