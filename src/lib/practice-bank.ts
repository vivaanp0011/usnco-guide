import { subjectAreas } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { subjectShortLabel, topicLabel } from "./labels";
import { practiceTopicIds } from "./problem-topic-index";
import type { Problem } from "./types";

export const practiceProblems: Problem[] = allProblems.filter(
  (problem) => !problem.id.startsWith("diag-") && !problem.id.startsWith("eq-quiz-"),
);

const titleTopic: Record<string, string> = {
  stoichiometry: "stoichiometry",
  atomic: "atomic structure",
  bonding: "bonding",
  states: "states of matter",
  thermo: "thermodynamics",
  kinetics: "kinetics",
  equilibrium: "equilibrium",
  acids: "acids and solubility",
  redox: "redox",
  descriptive: "descriptive chemistry",
  organic: "organic chemistry",
};

export type PracticeTopicSummary = {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  count: number;
};

export function practiceTopicPath(topicId: string): string {
  return `/practice/${topicId}`;
}

export function practiceProblemHref(topicId: string, problemId: string): string {
  return `/practice/${topicId}#${problemId}`;
}

export function practiceTopicSummaries(): { total: number; topics: PracticeTopicSummary[] } {
  const counts = new Map<string, number>();
  for (const problem of practiceProblems) {
    counts.set(problem.topic, (counts.get(problem.topic) ?? 0) + 1);
  }

  const topicOrder = practiceTopicIds as readonly string[];
  const ordered = [
    ...topicOrder.filter((id) => counts.has(id)),
    ...[...counts.keys()].filter((id) => !topicOrder.includes(id)),
  ];

  const topics = ordered.map((id) => {
    const area = subjectAreas.find((subject) => subject.id === id);
    return {
      id,
      label: area?.title ?? topicLabel(id),
      shortLabel: subjectShortLabel(id),
      description: area?.description ?? "",
      count: counts.get(id) ?? 0,
    };
  });

  return { total: practiceProblems.length, topics };
}

export function getPracticeTopic(topicId: string): PracticeTopicSummary | undefined {
  return practiceTopicSummaries().topics.find((topic) => topic.id === topicId);
}

export function problemsForTopic(topicId: string): Problem[] {
  return practiceProblems.filter((problem) => problem.topic === topicId);
}

export function practiceTopicSeo(topic: PracticeTopicSummary) {
  const phrase = titleTopic[topic.id] ?? topic.shortLabel.toLowerCase();
  return {
    title: `USNCO ${phrase} practice problems`,
    description: `${topic.count} free USNCO practice problems on ${topic.label.toLowerCase()}, with hints and worked solutions for the Local and National Exams.`,
    path: practiceTopicPath(topic.id),
  };
}
