import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessonBySlug, lessons } from "../../../../content/curriculum";
import { compileLessonMdx, lessonExists } from "@/lib/lessons";
import { LessonActions } from "./LessonActions";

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

  const prereqTitles = meta.prerequisiteSlugs.map(
    (p) => lessons.find((l) => l.slug === p)?.title ?? p,
  );

  return (
    <article>
      <header className="mb-8 border-b border-border pb-6">
        <p className="text-sm text-muted-foreground">National Exam preparation · Chemical equilibrium</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">{meta.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Difficulty {meta.difficulty}/5 · ~{meta.estimatedMinutes} min
        </p>
        {prereqTitles.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground">
            Prerequisites:{" "}
            {meta.prerequisiteSlugs.map((p, i) => {
              const l = lessons.find((x) => x.slug === p);
              return (
                <span key={p}>
                  {l?.status === "published" ? (
                    <Link href={`/lessons/${p}`} className="text-sky-300 hover:underline">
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
        <LessonActions slug={slug} />
      </header>
      <div className="lesson-content">{compiled.body}</div>
      {meta.nextLessonSlug && (
        <footer className="mt-12 border-t border-border pt-6">
          <p className="text-sm font-medium text-foreground">Suggested next lesson</p>
          <Link
            href={`/lessons/${meta.nextLessonSlug}`}
            className="mt-1 inline-block text-sky-300 hover:underline"
          >
            {lessons.find((l) => l.slug === meta.nextLessonSlug)?.title}
          </Link>
        </footer>
      )}
    </article>
  );
}