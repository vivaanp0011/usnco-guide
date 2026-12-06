import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getLessonBySlug,
  lessons,
  pathLabels,
  subjectAreas,
  units,
} from "../../../../content/curriculum";
import { lessonPracticeIds, practiceLinkForLesson } from "../../../../content/lesson-practice";
import { compileLessonMdx, lessonExists } from "@/lib/lessons";
import { LessonActions } from "./LessonActions";
import { LessonTableOfContents } from "@/components/lesson/LessonTableOfContents";
import { difficultyRubric } from "@/lib/difficulty";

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
  return { title: meta.title };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const meta = getLessonBySlug(slug);
  if (!meta || meta.status !== "published" || !lessonExists(slug)) notFound();

  const compiled = await compileLessonMdx(slug);
  if (!compiled) notFound();

  const subject = subjectAreas.find((s) => s.id === meta.subjectAreaId);
  const unit = units.find((u) => u.id === meta.unitId);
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
    <div className="flex gap-10">
      <article className="min-w-0 flex-1">
        <header className="mb-8 border-b border-border pb-6">
          <p className="text-sm text-muted-foreground">
            {pathLabels[meta.path]}
            {subject ? ` · ${subject.title}` : ""}
            {unit ? ` · ${unit.title}` : ""}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{meta.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Difficulty {meta.difficulty}/5 ({difficultyRubric[meta.difficulty]}) · ~
            {meta.estimatedMinutes} min reading
          </p>
          {meta.prerequisiteSlugs.length > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">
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
            <p className="mt-2 text-sm">
              <Link href={practiceLinkForLesson(slug)} className="link">
                {practiceIds.length} linked practice problems
              </Link>
            </p>
          )}
          <LessonActions slug={slug} />
        </header>
        <div className="lesson-content">{compiled.body}</div>
        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-sm">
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
        {meta.nextLessonSlug && (
          <footer className="mt-6 text-sm text-muted-foreground">
            Suggested next:{" "}
            <Link href={`/lessons/${meta.nextLessonSlug}`} className="link">
              {lessons.find((l) => l.slug === meta.nextLessonSlug)?.title}
            </Link>
          </footer>
        )}
      </article>
      <LessonTableOfContents />
    </div>
  );
}