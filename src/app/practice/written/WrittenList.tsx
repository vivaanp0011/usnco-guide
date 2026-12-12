"use client";

import Link from "next/link";
import { ChevronRight, Check, Clock3 } from "lucide-react";
import { useProgress } from "@/components/ProgressProvider";
import { writtenIndex, writtenPartCount } from "../../../../content/written-index";
import { writtenScore } from "@/lib/written-scores";

export function WrittenList() {
  const { progress } = useProgress();
  return (
    <ol className="written-list" data-path="national">
      {writtenIndex.map(({ slug, title, minutes, focus }, i) => {
        const score = writtenScore(progress.written?.[slug]);
        return (
          <li key={slug}>
            <Link href={"/practice/written/" + slug}>
              <span className={"lesson-number" + (score.complete ? " done" : "")} aria-hidden>
                {score.complete ? <Check size={17} /> : String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2>{title}</h2>
                <p>{focus}</p>
                <span className="list-meta">
                  <span>
                    <Clock3 size={14} />
                    {minutes} min
                  </span>
                  <span>{2 * writtenPartCount} points</span>
                </span>
              </div>
              <span className="more">
                {score.status} <ChevronRight size={16} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
