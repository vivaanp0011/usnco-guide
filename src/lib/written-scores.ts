import { writtenPartCount } from "../../content/written-index";
import type { WrittenAttempt } from "./types";

export function writtenScore(attempts: WrittenAttempt[] = []) {
  const reviewed = attempts.filter((a) => a.credit);
  const points = reviewed.reduce((sum, row) => sum + (row.credit?.filter(Boolean).length ?? 0), 0);
  const started = reviewed.length > 0 || attempts.some((a) => a.response.trim());
  const complete = reviewed.length === writtenPartCount;
  const status = complete
    ? points + " / " + 2 * writtenPartCount + " points"
    : started
      ? reviewed.length + " / " + writtenPartCount + " scored"
      : "Start";
  return { complete, points, started, reviewed: reviewed.length, status };
}
