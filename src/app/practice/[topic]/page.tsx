import Link from "next/link";
import { ArrowLeft, BookOpen, ListChecks } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { problemTitle } from "@/lib/problem-display";
import { getPracticeTopic, practiceTopicSeo, problemsForTopic } from "@/lib/practice-bank";
import { practiceTopicIds } from "@/lib/problem-topic-index";
import {
  breadcrumbList,
  itemListNode,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
} from "@/lib/seo";
import { PracticeBank } from "../PracticeBank";

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return practiceTopicIds.map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: Props) {
  const { topic: topicId } = await params;
  const topic = getPracticeTopic(topicId);
  if (!topic) return { title: "Practice" };
  return pageMetadata(practiceTopicSeo(topic));
}

export default async function PracticeTopicPage({ params }: Props) {
  const { topic: topicId } = await params;
  const topic = getPracticeTopic(topicId);
  if (!topic) notFound();

  const seo = practiceTopicSeo(topic);
  const problems = problemsForTopic(topic.id);

  return (
    <div>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({
            name: seo.title,
            description: seo.description,
            path: seo.path,
            learningResourceType: "Practice problems",
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Practice", path: "/practice" },
            { name: topic.label, path: seo.path },
          ]),
          itemListNode({
            name: seo.title,
            path: seo.path,
            items: problems.map((problem) => ({
              name: problemTitle(problem),
              path: `${seo.path}#${problem.id}`,
            })),
          }),
        ])}
      />
      <header className="page-intro bank-heading">
        <div>
          <Link className="more mb-4" href="/practice">
            <ArrowLeft size={16} />
            All practice problems
          </Link>
          <h1 className="page-title">{topic.shortLabel}</h1>
          <p className="mt-3 text-muted-foreground">
            {topic.count} problems · {topic.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link className="action" href={"/lessons#lessons-" + topic.id}>
            <BookOpen size={16} />
            Related lessons
          </Link>
          <Link className="more" href="/practice/review">
            <ListChecks size={16} />
            Mixed review
          </Link>
        </div>
      </header>
      <PracticeBank topic={topic} key={topic.id} />
    </div>
  );
}
