import { lessons } from "../../content/curriculum";
import type { LessonMeta } from "./types";

const topicToLessons: Record<string, string[]> = {
  stoichiometry: ["mole-map", "solutions-conc"],
  atomic: ["quantum-numbers", "periodic-trends"],
  bonding: ["lewis-vsepr"],
  states: ["ideal-gas", "phase-diagrams"],
  thermo: ["enthalpy-hess", "gibbs-spontaneity"],
  kinetics: ["rate-laws"],
  equilibrium: [
    "dynamic-equilibrium",
    "kc-and-kp",
    "reaction-quotient",
    "ice-tables",
    "le-chatelier",
  ],
  acids: ["weak-acids", "buffers"],
  redox: ["redox-balancing", "nernst"],
  descriptive: ["lab-safety-error", "qualitative-cations"],
  organic: ["functional-groups", "org-mechanisms"],
};

export function recommendLessonsForTopic(topic: string, limit = 3): string[] {
  const slugs = topicToLessons[topic] ?? [];
  return slugs
    .filter((slug) => {
      const l = lessons.find((x) => x.slug === slug);
      return l?.status === "published";
    })
    .slice(0, limit);
}

export interface DiagnosticTopicStats {
  correct: number;
  total: number;
  skipped: number;
}

export interface LessonRecommendation {
  lesson: LessonMeta;
  topicId: string;
  reason: string;
  isPrerequisite: boolean;
}

/**
 * Build a personalized list of lessons for a single topic that had missed or skipped items,
 * prepending unmet prerequisites when the prerequisite topic was not already passed.
 */
export function recommendForDiagnosticTopic(
  topicId: string,
  byTopic: Record<string, DiagnosticTopicStats>,
  completedLessons: string[],
): LessonRecommendation[] {
  const stats = byTopic[topicId];
  if (!stats || stats.correct >= stats.total) return [];

  const missed = stats.total - stats.correct - stats.skipped;
  const baseReason =
    stats.skipped > 0 && missed > 0
      ? `Missed ${missed} and skipped ${stats.skipped} of ${stats.total} in this topic`
      : stats.skipped > 0
        ? `Skipped ${stats.skipped} of ${stats.total} in this topic`
        : `Missed ${missed} of ${stats.total} in this topic`;

  const targetSlugs = recommendLessonsForTopic(topicId, 2);
  const out: LessonRecommendation[] = [];
  const seen = new Set<string>();

  for (const slug of targetSlugs) {
    const lesson = lessons.find((l) => l.slug === slug && l.status === "published");
    if (!lesson) continue;

    for (const prereqSlug of lesson.prerequisiteSlugs) {
      if (seen.has(prereqSlug) || completedLessons.includes(prereqSlug)) continue;
      const prereq = lessons.find((l) => l.slug === prereqSlug && l.status === "published");
      if (!prereq) continue;
      const prereqTopic = byTopic[prereq.subjectAreaId];
      // Include prerequisite if its own subject had a gap or wasn't tested with full accuracy
      if (!prereqTopic || prereqTopic.correct < prereqTopic.total) {
        seen.add(prereq.slug);
        out.push({
          lesson: prereq,
          topicId: prereq.subjectAreaId,
          reason: `Prerequisite before ${lesson.title}`,
          isPrerequisite: true,
        });
      }
    }

    if (!seen.has(lesson.slug)) {
      seen.add(lesson.slug);
      out.push({
        lesson,
        topicId,
        reason: baseReason,
        isPrerequisite: false,
      });
    }
  }

  return out;
}