import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { problemTitle } from "@/lib/problem-display";
import {
  getPracticeTopic,
  practiceTopicPath,
  practiceTopicSeo,
  practiceTopicSummaries,
  problemsForTopic,
} from "@/lib/practice-bank";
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
  const others = practiceTopicSummaries().topics.filter((item) => item.id !== topic.id);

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
      <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="link">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/practice" className="link">
              Practice
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>{topic.label}</li>
        </ol>
      </nav>
      <h1 className="page-title mt-3">{seo.title}</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        {topic.description} {topic.count} free USNCO practice problems, with hints and worked solutions.
      </p>
      <PracticeBank topic={topic} />
      <nav className="mt-10" aria-label="Other subjects">
        <h2 className="section-heading">Other subjects</h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-ui">
          {others.map((item) => (
            <li key={item.id}>
              <Link href={practiceTopicPath(item.id)} className="link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
