import Link from "next/link";
import { subjectAreas } from "../../../content/curriculum";
import { allProblems } from "../../../content/problems";
import { topicLabel } from "@/lib/labels";

const practiceProblems = allProblems.filter(
  (problem) => !problem.id.startsWith("diag-") && !problem.id.startsWith("eq-quiz-"),
);

export function practiceTopicSummaries() {
  const counts = new Map<string, number>();
  for (const problem of practiceProblems) {
    counts.set(problem.topic, (counts.get(problem.topic) ?? 0) + 1);
  }

  const known = subjectAreas
    .filter((area) => counts.has(area.id))
    .map((area) => ({
      id: area.id,
      label: area.title,
      description: area.description,
      count: counts.get(area.id) ?? 0,
    }));

  const extra = [...counts.entries()]
    .filter(([id]) => !subjectAreas.some((area) => area.id === id))
    .map(([id, count]) => ({
      id,
      label: topicLabel(id),
      description: "",
      count,
    }));

  return { total: practiceProblems.length, topics: [...known, ...extra] };
}

export function PracticeTopics() {
  const { topics } = practiceTopicSummaries();

  return (
    <section className="mt-8" aria-labelledby="practice-subjects">
      <h2 id="practice-subjects" className="section-heading">
        Practice by subject
      </h2>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {topics.map((topic) => (
          <li key={topic.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
            <div className="min-w-0">
              <Link href={`/practice?topic=${encodeURIComponent(topic.id)}`} className="link text-ui font-medium">
                {topic.label}
              </Link>
              {topic.description ? (
                <p className="text-ui-meta text-muted-foreground">{topic.description}</p>
              ) : null}
            </div>
            <p className="text-ui-meta text-muted-foreground">
              {topic.count} problem{topic.count === 1 ? "" : "s"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
