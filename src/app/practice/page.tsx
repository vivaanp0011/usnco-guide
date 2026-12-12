import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { itemListNode, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";
import { practiceTopicPath, practiceTopicSummaries } from "@/lib/practice-bank";
import { PracticeBank } from "./PracticeBank";
import { ArrowUpRight, Files, ListChecks, NotebookPen, Timer } from "lucide-react";

const { total, topics } = practiceTopicSummaries();

const title = "USNCO practice problems";
const description = `${total} free USNCO practice problems by subject, with hints and worked solutions for the Local and National Exams.`;
const path = "/practice";

export const metadata = pageMetadata({ title, description, path });

export default function PracticePage() {
  return (
    <div>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({
            name: title,
            description,
            path,
            learningResourceType: "Practice problems",
          }),
          itemListNode({
            name: "USNCO practice by subject",
            path,
            items: topics.map((topic) => ({
              name: topic.label,
              path: practiceTopicPath(topic.id),
            })),
          }),
        ])}
      />
      <header className="page-intro bank-heading">
        <div>
          <p className="eyebrow mb-2">Problem bank</p>
          <h1 className="page-title">Practice problems</h1>
          <p className="mt-3 text-muted-foreground">
            {total} original problems with hints and worked solutions.
          </p>
        </div>
        <Link className="more" href="/study/national">
          National Exam path <ArrowUpRight size={16} />
        </Link>
      </header>
      <nav aria-label="Practice modes" className="practice-modes">
        <Link href="/practice/review">
          <ListChecks />
          <span>
            Mixed review<small>Five topics in one set</small>
          </span>
        </Link>
        <Link href="/practice/written">
          <NotebookPen />
          <span>
            Written practice<small>Score your reasoning</small>
          </span>
        </Link>
        <Link href="/practice/exam">
          <Files />
          <span>
            Past papers<small>Timed or untimed</small>
          </span>
        </Link>
        <Link href="/quiz/equilibrium">
          <Timer />
          <span>
            Equilibrium quiz<small>Eight questions</small>
          </span>
        </Link>
      </nav>
      <PracticeBank />
    </div>
  );
}
