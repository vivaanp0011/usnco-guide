import { problemTitle } from "@/lib/problem-display";
import {
  practiceTopicSummaries,
  problemsForTopic,
  type PracticeTopicSummary,
} from "@/lib/practice-bank";
import type { Problem } from "@/lib/types";
import { PracticeFilterBar } from "./PracticeFilterBar";
import { ProblemDisclosure } from "./ProblemDisclosure";

function ProblemList({ problems }: { problems: Problem[] }) {
  return (
    <ul className="mt-3 divide-y divide-border border-y border-border">
      {problems.map((problem) => (
        <li
          key={problem.id}
          data-problem
          data-id={problem.id}
          data-difficulty={problem.difficulty}
          data-exam={problem.examFocus}
          data-type={problem.type}
        >
          <ProblemDisclosure problem={problem} title={problemTitle(problem)} />
        </li>
      ))}
    </ul>
  );
}

export function PracticeBank({
  topic,
  collapsible = false,
}: {
  topic?: PracticeTopicSummary;
  collapsible?: boolean;
}) {
  const { topics } = practiceTopicSummaries();
  const problems = topic ? problemsForTopic(topic.id) : [];

  return (
    <div>
      <PracticeFilterBar
        topic={topic?.id ?? "all"}
        topics={topics.map((item) => ({ id: item.id, label: item.label }))}
        total={topic ? topic.count : topics.reduce((sum, item) => sum + item.count, 0)}
        collapsible={collapsible}
      />
      {!collapsible && topic ? (
        <div id="practice-problem-list">
          <ProblemList problems={problems} />
        </div>
      ) : null}
    </div>
  );
}
