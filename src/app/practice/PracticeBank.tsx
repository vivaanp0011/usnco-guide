import { ProblemRunner } from "@/components/ProblemRunner";
import { difficultyLabel, problemFormatLabel, topicLabel } from "@/lib/labels";
import { problemTitle } from "@/lib/problem-display";
import {
  practiceTopicSummaries,
  problemsForTopic,
  type PracticeTopicSummary,
} from "@/lib/practice-bank";
import type { Problem } from "@/lib/types";
import { PracticeFilterBar } from "./PracticeFilterBar";

function ProblemList({ problems }: { problems: Problem[] }) {
  return (
    <ul className="mt-4 divide-y divide-border rounded-md border border-border">
      {problems.map((problem) => (
        <li key={problem.id} data-problem data-id={problem.id} data-difficulty={problem.difficulty} data-exam={problem.examFocus} data-type={problem.type}>
          <details id={problem.id} className="scroll-mt-28">
            <summary className="cursor-pointer px-4 py-3 hover:bg-muted/40">
              <span className="block text-ui font-medium leading-snug text-foreground">{problemTitle(problem)}</span>
              <span className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-ui-meta text-muted-foreground">
                <span>{problem.id}</span>
                <span aria-hidden>·</span>
                <span>{topicLabel(problem.topic)}</span>
                <span aria-hidden>·</span>
                <span>{difficultyLabel(problem.difficulty)}</span>
                <span aria-hidden>·</span>
                <span>{problemFormatLabel(problem.type)}</span>
              </span>
            </summary>
            <div className="border-t border-border bg-muted/20 px-4 py-4">
              <ProblemRunner problem={problem} showMeta={false} embedded />
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

export function PracticeBank({ topic }: { topic?: PracticeTopicSummary }) {
  const { topics } = practiceTopicSummaries();
  const problems = topic ? problemsForTopic(topic.id) : [];

  return (
    <div>
      <PracticeFilterBar
        topic={topic?.id ?? "all"}
        topics={topics.map((item) => ({ id: item.id, label: item.label }))}
        total={topic ? topic.count : topics.reduce((sum, item) => sum + item.count, 0)}
      />
      <div id="practice-problem-list">
        {topic ? (
          <ProblemList problems={problems} />
        ) : (
          topics.map((item) => (
            <section key={item.id} data-topic-group className="mt-10" aria-labelledby={`practice-${item.id}`}>
              <h2 id={`practice-${item.id}`} className="section-heading">
                {item.label}
              </h2>
              {item.description ? (
                <p className="mt-2 text-ui text-muted-foreground">{item.description}</p>
              ) : null}
              <ProblemList problems={problemsForTopic(item.id)} />
            </section>
          ))
        )}
      </div>
    </div>
  );
}
