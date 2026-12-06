import { ChevronDown } from "lucide-react";
import { ProblemRunner } from "@/components/ProblemRunner";
import { difficultyLabel, examFocusLabel, problemFormatLabel } from "@/lib/labels";
import { problemTitle } from "@/lib/problem-display";
import {
  practiceTopicSummaries,
  problemsForTopic,
  type PracticeTopicSummary,
} from "@/lib/practice-bank";
import type { Problem } from "@/lib/types";
import { PracticeFilterBar } from "./PracticeFilterBar";
import { ProblemRowStatus } from "./ProblemRowStatus";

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
          <details id={problem.id} className="group scroll-mt-24">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 transition-colors duration-150 hover:bg-muted/35 sm:px-2 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0">
                <span className="block text-ui font-medium leading-snug text-foreground">
                  {problemTitle(problem)}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-ui-meta text-muted-foreground">
                  <span className="font-mono text-xs">{problem.id}</span>
                  <span aria-hidden>·</span>
                  <span>{difficultyLabel(problem.difficulty)}</span>
                  <span aria-hidden>·</span>
                  <span>{examFocusLabel(problem.examFocus)}</span>
                  <span aria-hidden>·</span>
                  <span>{problemFormatLabel(problem.type)}</span>
                </span>
                <ProblemRowStatus problemId={problem.id} />
              </div>
              <ChevronDown
                className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="border-t border-border bg-muted/20 px-4 py-6 sm:px-6">
              <ProblemRunner problem={problem} showMeta={false} embedded />
            </div>
          </details>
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
      <div id="practice-problem-list" hidden={collapsible}>
        {topic ? (
          <ProblemList problems={problems} />
        ) : (
          topics.map((item) => (
            <section
              key={item.id}
              data-topic-group
              className="mt-10"
              aria-labelledby={`practice-${item.id}`}
            >
              <h2 id={`practice-${item.id}`} className="section-heading">
                {item.label}
              </h2>
              {item.description ? (
                <p className="mt-1 text-ui text-muted-foreground">{item.description}</p>
              ) : null}
              <ProblemList problems={problemsForTopic(item.id)} />
            </section>
          ))
        )}
      </div>
    </div>
  );
}
