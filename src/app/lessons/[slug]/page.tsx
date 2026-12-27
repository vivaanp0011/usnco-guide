import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Clock3, Flag, ListChecks } from "lucide-react";
import { getLessonBySlug, lessons, subjectAreas } from "../../../../content/curriculum";
import { lessonPracticeIds, practiceLinkForLesson } from "../../../../content/lesson-practice";
import { objectives } from "../../../../content/learning";
import { site } from "../../../../content/site";
import { compileLessonMdx } from "@/lib/lessons";
import { practiceProblems } from "@/lib/practice-bank";
import { problemTitle } from "@/lib/problem-display";
import { LessonActions } from "./LessonActions";
import { LessonOnThisPage } from "@/components/lesson/LessonOnThisPage";
import { ExamLinks } from "@/components/lesson/ExamLinks";
import { SubjectArt } from "@/components/SubjectArt";
import { JsonLd } from "@/components/JsonLd";
import { ProblemDisclosure } from "@/app/practice/ProblemDisclosure";
import { lessonPageSeo } from "@/lib/lesson-seo";
import { difficultyLabel, subjectShortLabel } from "@/lib/labels";
import { pathNavLabels, studyPathHref, studySequence } from "@/lib/study-paths";
import { breadcrumbList, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return lessons.filter((l) => l.status === "published").map(({ slug }) => ({ slug }));
}

function getPage(slug: string) {
  const meta = getLessonBySlug(slug);
  if (!meta || meta.status !== "published") notFound();
  const subject = subjectAreas.find((s) => s.id === meta.subjectAreaId);
  const seo = lessonPageSeo(meta, subject?.title ?? "Chemistry", objectives[slug]);
  return { meta, seo };
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(getPage((await params).slug).seo);
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const { meta, seo } = getPage(slug);
  const compiled = await compileLessonMdx(slug);
  if (!compiled) notFound();
  const crumbs = [
    { name: "Lessons", path: "/lessons" },
    { name: pathNavLabels[meta.path], path: studyPathHref(meta.path) },
    {
      name: subjectShortLabel(meta.subjectAreaId),
      path: studyPathHref(meta.path) + "#" + meta.subjectAreaId,
    },
  ];
  const ids = lessonPracticeIds[slug];
  const problems = ids
    .map((id) => practiceProblems.find((p) => p.id === id)!)
    .sort((a, b) => a.difficulty - b.difficulty);
  // The easiest problem from each prerequisite, skipping any this lesson already lists.
  const warmups = meta.prerequisiteSlugs.flatMap((p) =>
    practiceProblems
      .filter((q) => lessonPracticeIds[p].includes(q.id) && !ids.includes(q.id))
      .sort((a, b) => a.difficulty - b.difficulty)
      .slice(0, 1),
  );
  const index = studySequence.indexOf(meta);
  const prev = studySequence[index - 1];
  const next = studySequence[index + 1];
  const sections = [
    ...compiled.sections,
    { id: "practice", text: "Practice problems" },
    { id: "past-exams", text: "Try a past exam" },
  ];

  return (
    <div className="reader-layout" data-path={meta.path}>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({ name: seo.title, description: seo.description, path: seo.path }),
          breadcrumbList([...crumbs, { name: meta.title, path: seo.path }]),
        ])}
      />
      <div className="lesson-cover no-print">
        <SubjectArt id={meta.subjectAreaId} wide priority sizes="(max-width: 1200px) 94vw, 1100px" />
      </div>
      <header className="reader-header">
        <nav className="reader-crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={c.path}>
              {i > 0 && <ChevronRight size={14} />}
              <Link href={c.path}>{c.name}</Link>
            </span>
          ))}
        </nav>
        <h1 className="page-title">{meta.title}</h1>
        <div className="reading-meta">
          <span>{difficultyLabel(meta.difficulty)}</span>
          <span>
            <Clock3 size={15} /> {meta.estimatedMinutes} min with practice
          </span>
          <a href="#practice">
            <ListChecks size={17} /> {problems.length} problems
          </a>
        </div>
        {meta.prerequisiteSlugs.length > 0 && (
          <p className="text-ui-meta text-muted-foreground mt-4">
            Before you start, review{" "}
            {meta.prerequisiteSlugs.map((p, i) => (
              <span key={p}>
                {i > 0 ? " and " : ""}
                <Link className="link" href={"/lessons/" + p}>
                  {getLessonBySlug(p)?.title}
                </Link>
              </span>
            ))}
            .
          </p>
        )}
      </header>
      <LessonOnThisPage key={slug} slug={slug} sections={sections} />
      <article className="reader-article">
        {warmups.length > 0 && (
          <section className="lesson-warmup no-print" aria-labelledby="warm-up">
            <h2 id="warm-up">Warm up</h2>
            <p>This lesson uses earlier material. Try to recall it before you read on.</p>
            <div className="problem-list">
              {warmups.map((p) => (
                <ProblemDisclosure key={p.id} problem={p} title={problemTitle(p)} />
              ))}
            </div>
          </section>
        )}
        <div className="lesson-content">{compiled.body}</div>
        <section className="lesson-set" aria-labelledby="practice">
          <h2 id="practice">Practice problems</h2>
          <p>
            Work in order, or{" "}
            <Link className="link" href={practiceLinkForLesson(slug)}>
              open this set in the problem bank
            </Link>
            .
          </p>
          <div className="problem-list">
            {problems.map((p) => (
              <ProblemDisclosure key={p.id} problem={p} title={problemTitle(p)} />
            ))}
          </div>
        </section>
        <ExamLinks slug={slug} />
        <div className="reader-actions no-print">
          <LessonActions slug={slug} record />
          <a
            href={
              site.githubUrl +
              "/issues/new?title=" +
              encodeURIComponent("Lesson feedback · " + meta.title)
            }
            target="_blank"
            rel="noreferrer"
            className="more"
          >
            <Flag size={15} /> Report a mistake
          </a>
        </div>
        <nav aria-label="Lesson sequence" className="reader-sequence no-print">
          {prev ? (
            <Link href={"/lessons/" + prev.slug}>
              <span>
                <ArrowLeft size={15} />
                Previous
              </span>
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          <Link href={next ? "/lessons/" + next.slug : "/progress"}>
            <span>
              {next ? "Up next" : "Review"}
              <ArrowRight size={15} />
            </span>
            {next?.title ?? "My progress"}
          </Link>
        </nav>
      </article>
    </div>
  );
}
