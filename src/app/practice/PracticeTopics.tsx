import Link from "next/link";
import { practiceTopicPath, practiceTopicSummaries } from "@/lib/practice-bank";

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
              <Link href={practiceTopicPath(topic.id)} className="link text-ui font-medium">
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
