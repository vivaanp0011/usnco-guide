import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getLessonBySlug,
  lessons,
  subjectAreas,
  units,
} from "../../../../content/curriculum";
import { lessonPracticeIds, practiceLinkForLesson } from "../../../../content/lesson-practice";
import { site } from "../../../../content/site";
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
  const unitLessons = lessons
    .filter((l) => l.unitId === meta.unitId && l.status === "published")
    .sort((a, b) => a.order - b.order);
  const currentIdx = unitLessons.findIndex((l) => l.slug === slug);
  const previous = currentIdx > 0 ? unitLessons[currentIdx - 1] : null;
  const nextLesson = meta.nextLessonSlug
    ? lessons.find((l) => l.slug === meta.nextLessonSlug)
    : null;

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
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="link">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={studyPathHref(meta.path)} className="link">
              {pathNavLabels[meta.path]}
            </Link>
          </li>
          {subject ? (
            <>
              <li aria-hidden>/</li>
              <li>
                <Link href={`${studyPathHref(meta.path)}#${subject.id}`} className="link">
                  {subject.title}
                </Link>
              </li>
            </>
          ) : null}
        </ol>
      </nav>

      <header className="mb-10 mt-4 border-b border-border pb-8">
        <h1 className="page-title">{meta.title}</h1>
        <p className="mt-4 text-prose text-muted-foreground">
          {unit?.description ?? subject?.description ?? "Lesson reading and practice."}
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-ui-meta text-muted-foreground">
          <LessonMetaLine
            difficulty={meta.difficulty}
            minutes={meta.estimatedMinutes}
            suffix="reading"
          />
          {practiceIds.length > 0 && (
            <>
              <span aria-hidden>·</span>
              <Link href={practiceLinkForLesson(slug)} className="link">
                Related practice ({practiceIds.length} problems)
              </Link>
            </>
          )}
        </p>
        {meta.prerequisiteSlugs.length > 0 && (
          <p className="mt-2 text-ui-meta text-muted-foreground">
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
                  {i < meta.prerequisiteSlugs.length - 1 ? " · " : ""}
                </span>
              );
            })}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <LessonActions slug={slug} />
          <a
            href={`${site.githubUrl}/issues/new?title=${encodeURIComponent(
              `Lesson mistake: ${meta.slug}`,
            )}&body=${encodeURIComponent(
              `Lesson: ${meta.title} (/lessons/${meta.slug})\n\nWhat looks incorrect or unclear?\n`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link text-ui-meta text-muted-foreground hover:text-foreground"
          >
            Report a mistake
          </a>
        </div>
      </header>

      <LessonOnThisPage />
      <div className="lesson-content">{compiled.body}</div>

      <nav
        aria-label="Lesson sequence"
        className="mt-16 grid gap-6 border-t border-border pt-8 sm:grid-cols-2"
      >
        {previous ? (
          <Link href={`/lessons/${previous.slug}`} className="group block">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <ArrowLeft className="size-3" aria-hidden />
              Previous
            </span>
            <span className="mt-1 block font-[family-name:var(--font-display)] text-lg font-medium text-foreground group-hover:underline underline-offset-4">
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextLesson && (
          <Link href={`/lessons/${nextLesson.slug}`} className="group block sm:text-right">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              Next
              <ArrowRight className="size-3" aria-hidden />
            </span>
            <span className="mt-1 block font-[family-name:var(--font-display)] text-lg font-medium text-foreground group-hover:underline underline-offset-4">
              {nextLesson.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}