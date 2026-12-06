import Link from "next/link";
import { getPublishedLessons, subjectAreas } from "../../../content/curriculum";
import { JsonLd } from "@/components/JsonLd";
import { LessonMetaLine } from "@/components/LessonMetaLine";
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
    <div className="space-y-12">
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
      <header className="border-b border-border pb-8">
        <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="link">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>Lessons</li>
          </ol>
        </nav>
        <h1 className="page-title mt-4">All lessons</h1>
        <p className="mt-3 max-w-2xl text-prose text-muted-foreground">
          {published.length} published lessons across {groups.length} chemistry subjects.
        </p>
      </header>

      <div className="space-y-12">
        {groups.map(({ subject, lessons }) => (
          <section
            key={subject.id}
            aria-labelledby={`lessons-${subject.id}`}
            className="grid gap-4 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-4">
              <h2 id={`lessons-${subject.id}`} className="section-heading">
                {subjectShortLabel(subject.id)}
              </h2>
              <p className="mt-1.5 text-ui-meta text-muted-foreground">{subject.description}</p>
            </div>
            <ul className="divide-y divide-border border-y border-border lg:col-span-8">
              {lessons.map((lesson) => (
                <li
                  key={lesson.slug}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5"
                >
                  <div>
                    <Link
                      href={`/lessons/${lesson.slug}`}
                      className="text-ui font-medium text-foreground hover:underline underline-offset-4"
                    >
                      {lesson.title}
                    </Link>
                    <p className="mt-0.5">
                      <LessonMetaLine
                        difficulty={lesson.difficulty}
                        minutes={lesson.estimatedMinutes}
                      />
                    </p>
                  </div>
                  <Link
                    href={studyPathHref(lesson.path)}
                    className="font-mono text-xs text-muted-foreground hover:text-foreground"
                  >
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
