import Link from "next/link";
import { getPublishedLessons, subjectAreas } from "../../../content/curriculum";
import { JsonLd } from "@/components/JsonLd";
import { subjectShortLabel } from "@/lib/labels";
import { pathNavLabels, studyPathHref } from "@/lib/study-paths";
import { breadcrumbList, itemListNode, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";

const published = getPublishedLessons();
const title = "USNCO chemistry lessons";
const description =
  "Free USNCO lessons by subject, from stoichiometry and atomic structure through equilibrium, acids, redox, and organic chemistry.";
const path = "/lessons";

export const metadata = pageMetadata({ title, description, path });

export default function LessonsIndexPage() {
  const groups = subjectAreas
    .map((subject) => ({
      subject,
      lessons: published
        .filter((lesson) => lesson.subjectAreaId === subject.id)
        .sort((a, b) => a.order - b.order),
    }))
    .filter((group) => group.lessons.length > 0);

  return (
    <div>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({ name: title, description, path }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Lessons", path },
          ]),
          itemListNode({
            name: title,
            path,
            items: published.map((lesson) => ({
              name: lesson.title,
              path: `/lessons/${lesson.slug}`,
            })),
          }),
        ])}
      />
      <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="link">
              Home
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>Lessons</li>
        </ol>
      </nav>
      <h1 className="page-title mt-3">USNCO chemistry lessons</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        {published.length} published lessons. Each one links to practice for that subject.
      </p>
      <div className="mt-8 space-y-8">
        {groups.map(({ subject, lessons }) => (
          <section key={subject.id} aria-labelledby={`lessons-${subject.id}`}>
            <h2 id={`lessons-${subject.id}`} className="section-heading">
              {subjectShortLabel(subject.id)}
            </h2>
            <p className="mt-1 text-ui-meta text-muted-foreground">{subject.description}</p>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {lessons.map((lesson) => (
                <li key={lesson.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <Link href={`/lessons/${lesson.slug}`} className="link text-ui font-medium">
                    {lesson.title}
                  </Link>
                  <Link href={studyPathHref(lesson.path)} className="text-ui-meta text-muted-foreground hover:text-foreground">
                    {pathNavLabels[lesson.path]}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
