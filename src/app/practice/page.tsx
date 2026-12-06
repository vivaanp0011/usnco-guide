import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  itemListNode,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
} from "@/lib/seo";
import { practiceTopicPath, practiceTopicSummaries } from "@/lib/practice-bank";
import { PracticeBank } from "./PracticeBank";
import { PracticeTopics } from "./PracticeTopics";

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
      <h1 className="page-title">USNCO practice problems</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        {total} problems with hints, grading where applicable, and worked solutions.{" "}
        <Link href="/quiz/equilibrium" className="link">
          Equilibrium quiz
        </Link>
      </p>
      <PracticeTopics />
      <PracticeBank collapsible />
    </div>
  );
}
