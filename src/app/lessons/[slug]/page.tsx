import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getLessonBySlug,
  lessons,
  subjectAreas,
  units,
} from "../../../../content/curriculum";
import { lessonPracticeIds, practiceLinkForLesson } from "../../../../content/lesson-practice";
import { compileLessonMdx, lessonExists } from "@/lib/lessons";
import { LessonActions } from "./LessonActions";
import { LessonOnThisPage } from "@/components/lesson/LessonOnThisPage";
import { LessonMetaLine } from "@/components/LessonMetaLine";
import { JsonLd } from "@/components/JsonLd";
import { lessonPageSeo } from "@/lib/lesson-seo";
import { pathNavLabels, studyPathHref } from "@/lib/study-paths";
import { breadcrumbList, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return lessons
    .filter((l) => l.status === "published")
    .map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const meta = getLessonBySlug(slug);
  if (!meta || meta.status !== "published") return { title: "Lesson" };
  const subject = subjectAreas.find((s) => s.id === meta.subjectAreaId);
  const unit = units.find((u) => u.id === meta.unitId);
  const subjectTitle = subject?.title ?? "Chemistry";
  const blurb = unit?.description ?? subject?.description ?? "Lesson reading and practice.";
  return pageMetadata(lessonPageSeo(meta, subjectTitle, blurb));
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const meta = getLessonBySlug(slug);
  if (!meta || meta.status !== "published" || !lessonExists(slug)) notFound();

  const compiled = await compileLessonMdx(slug);
  if (!compiled) notFound();

  const subject = subjectAreas.find((s) => s.id === meta.subjectAreaId);
  const unit = units.find((u) => u.id === meta.unitId);
  const subjectTitle = subject?.title ?? "Chemistry";
  const blurb = unit?.description ?? subject?.description ?? "Lesson reading and practice.";
  const seo = lessonPageSeo(meta, subjectTitle, blurb);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: pathNavLabels[meta.path], path: studyPathHref(meta.path) },
    ...(subject
      ? [{ name: subject.title, path: `${studyPathHref(meta.path)}#${subject.id}` }]
      : []),
    { name: meta.title, path: seo.path },
  ];
  const practiceIds = lessonPracticeIds[slug] ?? [];
  const prevSlug = lessons
    .filter((l) => l.unitId === meta.unitId && l.status === "published")
    .sort((a, b) => a.order - b.order)
    .findIndex((l) => l.slug === slug);
  const unitLessons = lessons
    .filter((l) => l.unitId === meta.unitId && l.status === "published")
    .sort((a, b) => a.order - b.order);
  const previous = prevSlug > 0 ? unitLessons[prevSlug - 1] : null;

  return (
    <article>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({
            name: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          breadcrumbList(crumbs),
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
          <li>
            <Link href={studyPathHref(meta.path)} className="link">
              {pathNavLabels[meta.path]}
            </Link>
          </li>
          {subject ? (
            <>
              <li aria-hidden>·</li>
              <li>
                <Link href={`${studyPathHref(meta.path)}#${subject.id}`} className="link">
                  {subject.title}
                </Link>
              </li>
            </>
          ) : null}
        </ol>
      </nav>

      <header className="mb-6 mt-3 border-b border-border pb-6">
        <h1 className="page-title">{meta.title}</h1>
        <p className="mt-3 text-prose text-muted-foreground">
          {unit?.description ?? subject?.description ?? "Lesson reading and practice."}
        </p>
        <p className="mt-3">
          <LessonMetaLine
            difficulty={meta.difficulty}
            minutes={meta.estimatedMinutes}
            suffix="reading"
          />
        </p>
        {meta.prerequisiteSlugs.length > 0 && (
          <p className="mt-2 text-ui text-muted-foreground">
            Prerequisites:{" "}
            {meta.prerequisiteSlugs.map((p, i) => {
              const l = lessons.find((x) => x.slug === p);
              return (
                <span key={p}>
                  {l?.status === "published" ? (
                    <Link href={`/lessons/${p}`} className="link">
                      {l.title}
                    </Link>
                  ) : (
                    <span>{l?.title ?? p} (planned)</span>
                  )}
                  {i < meta.prerequisiteSlugs.length - 1 ? "; " : ""}
                </span>
              );
            })}
          </p>
        )}
        {practiceIds.length > 0 && (
          <p className="mt-2 text-ui">
            <Link href={practiceLinkForLesson(slug)} className="link">
              Related practice ({practiceIds.length} problems)
            </Link>
          </p>
        )}
        <LessonActions slug={slug} />
      </header>

      <LessonOnThisPage />
      <div className="lesson-content">{compiled.body}</div>

      <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-ui">
        {previous ? (
          <Link href={`/lessons/${previous.slug}`} className="link">
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {meta.nextLessonSlug && (
          <Link href={`/lessons/${meta.nextLessonSlug}`} className="link text-right">
            {lessons.find((l) => l.slug === meta.nextLessonSlug)?.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}