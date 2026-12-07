"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProblemRunner } from "@/components/ProblemRunner";
import { difficultyLabel, examFocusLabel, problemFormatLabel } from "@/lib/labels";
import type { Problem } from "@/lib/types";
import { ProblemRowStatus } from "./ProblemRowStatus";

export function ProblemDisclosure({
  problem,
  title,
}: {
  problem: Problem;
  title: string;
}) {
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <details
      id={problem.id}
      className="group scroll-mt-24"
      onToggle={(event) => {
        if (event.currentTarget.open && !hasOpened) {
          setHasOpened(true);
        }
      }}
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 transition-colors duration-150 hover:bg-muted/35 sm:px-2 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <span className="block text-ui font-medium leading-snug text-foreground">{title}</span>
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
        {hasOpened ? <ProblemRunner problem={problem} showMeta={false} embedded /> : null}
      </div>
    </details>
  );
}
