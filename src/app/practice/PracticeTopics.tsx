import Link from "next/link";
import { practiceTopicPath, practiceTopicSummaries } from "@/lib/practice-bank";

export function PracticeTopics() {
  const { topics } = practiceTopicSummaries();

  return (
    <section className="mt-8" aria-labelledby="practice-subjects">
      <h2 id="practice-subjects" className="section-heading">
        Choose a subject
      </h2>
      <ul className="mt-3 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => (
          <li key={topic.id} className="border-b border-border py-3 sm:pr-6">
            <Link
              href={practiceTopicPath(topic.id)}
              className="group flex items-baseline justify-between gap-3"
            >
              <span className="text-ui font-medium text-foreground group-hover:underline underline-offset-4">
                {topic.label}
              </span>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                {topic.count}
              </span>
            </Link>
            {topic.description ? (
              <p className="mt-0.5 line-clamp-1 text-ui-meta text-muted-foreground">
                {topic.description}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
