import { lessonReadingMeta } from "@/lib/labels";
import type { Difficulty } from "@/lib/types";

export function LessonMetaLine({
  difficulty,
  minutes,
  suffix,
}: {
  difficulty: Difficulty;
  minutes: number;
  /** e.g. "reading" on lesson pages */
  suffix?: string;
}) {
  const meta = lessonReadingMeta(difficulty, minutes);
  return (
    <span className="text-ui-meta text-muted-foreground" title={meta.title}>
      {meta.text}
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}