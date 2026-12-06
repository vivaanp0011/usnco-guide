import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedLessons } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { pathNavLabels, studyPathHref, getSubjectGroupsForPath } from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import type { PathId } from "@/lib/types";
import { HomeContinue } from "./HomeContinue";
import { GlassHeroTitle } from "@/components/GlassHeroTitle";
import { FadeInSection } from "@/components/FadeInSection";
import { JsonLd } from "@/components/JsonLd";
import {
  defaultDescription,
  defaultTitle,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
  websiteNode,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absolute: true,
});

const paths: PathId[] = ["foundations", "local", "national"];
const numerals: Record<PathId, string> = {
  foundations: "I",
  local: "II",
  national: "III",
};

const pathBlurbs: Record<PathId, string> = {
  foundations:
    "Core quantitative fluency across stoichiometry, atomic structure, bonding, ideal gases, and laboratory error.",
  local:
    "Focused subject reviews and multiple-choice problem sets calibrated for the 60-question Local Exam.",
  national:
    "Extended derivations and multi-step problems in equilibrium, acid–base titrations, thermodynamics, redox, and organic mechanisms.",
};

export default function HomePage() {
  const published = getPublishedLessons();
  const practiceCount = allProblems.filter(
    (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
  ).length;
  const totalHours = Math.round(published.reduce((sum, l) => sum + l.estimatedMinutes, 0) / 60);

  return (
    <div className="space-y-20">
      <JsonLd
        data={jsonLdGraph([
          websiteNode(defaultDescription),
          learningResourceNode({
            name: "USNCO Guide",
            description: defaultDescription,
            path: "/",
          }),
        ])}
      />

      {/* Asymmetric Swiss Editorial Broadsheet Hero */}
      <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-8 lg:pr-12">
          <p className="text-ui-meta text-muted-foreground">
            U.S. National Chemistry Olympiad · Independent Study Edition
          </p>
          <div className="mt-4">
            <GlassHeroTitle />
          </div>
          <p className="mt-6 max-w-xl text-prose text-muted-foreground">
            Free chemistry lessons, worked derivations, and original problems built for the USNCO
            Local and National Exams.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/diagnostic"
              className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-foreground px-6 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85"
            >
              Take the 13-question diagnostic
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/study/foundations"
              className="inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-sm border border-border px-5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground"
            >
              Start Foundations
            </Link>
          </div>
          <HomeContinue />
        </div>

        {/* Colophon Facts Ledger */}
        <aside
          aria-label="Guide index"
          className="flex flex-col justify-end lg:col-span-4 lg:border-l lg:border-border lg:pl-10"
        >
          <dl className="divide-y divide-border border-t border-border lg:border-t-0">
            <div className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0">
              <dt className="text-ui-meta text-muted-foreground">Published lessons</dt>
              <dd className="font-mono text-sm font-medium tabular-nums text-foreground">
                {published.length} (~{totalHours} hr)
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-ui-meta text-muted-foreground">Practice archive</dt>
              <dd className="font-mono text-sm font-medium tabular-nums text-foreground">
                {practiceCount} problems
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-ui-meta text-muted-foreground">2027 Local Exam</dt>
              <dd className="font-mono text-sm font-medium tabular-nums text-foreground">
                Feb 27 – Mar 2
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5 last:pb-0">
              <dt className="text-ui-meta text-muted-foreground">2027 National Exam</dt>
              <dd className="font-mono text-sm font-medium tabular-nums text-foreground">
                Apr 16 – 18
              </dd>
            </div>
          </dl>
        </aside>
      </header>

      {/* Study Paths — Ruled Editorial Table of Contents */}
      <FadeInSection>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="section-heading">Study paths</h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-ui-meta text-muted-foreground">
            <Link href="/curriculum" className="link">
              Full curriculum
            </Link>
            <span aria-hidden>·</span>
            <Link href="/lessons" className="link">
              All lessons
            </Link>
          </div>
        </div>

        <ol className="mt-6 divide-y divide-border border-y border-border">
          {paths.map((path) => {
            const groups = getSubjectGroupsForPath(path);
            const pathLessons = published.filter((l) => l.path === path);
            const pathMins = pathLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);
            return (
              <li
                key={path}
                className="grid gap-4 py-8 transition-colors duration-150 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <div className="font-[family-name:var(--font-display)] text-lg italic text-muted-foreground lg:col-span-1">
                  {numerals[path]}
                </div>

                <div className="lg:col-span-3">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-foreground">
                    <Link href={studyPathHref(path)} className="hover:underline underline-offset-4">
                      {pathNavLabels[path]}
                    </Link>
                  </h3>
                  <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
                    {pathLessons.length} lessons · ~{Math.max(1, Math.round(pathMins / 60))} hr
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-ui text-muted-foreground">{pathBlurbs[path]}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-ui-meta text-muted-foreground">
                    {groups.map((g, i) => (
                      <span key={g.subjectId} className="inline-flex items-center gap-2">
                        {i > 0 ? <span aria-hidden>·</span> : null}
                        <Link
                          href={`${studyPathHref(path)}#${g.subjectId}`}
                          className="text-foreground/80 transition-colors hover:text-foreground hover:underline underline-offset-4"
                        >
                          {subjectShortLabel(g.subjectId)}
                        </Link>
                      </span>
                    ))}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={studyPathHref(path)}
                    className="link inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    Open path
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </FadeInSection>

      {/* Practice Archive & 2027 Examination Split */}
      <FadeInSection delay={60} className="grid gap-12 lg:grid-cols-2 lg:gap-0">
        <div className="space-y-4 lg:pr-12">
          <h2 className="section-heading">Practice archive</h2>
          <p className="text-ui text-muted-foreground">
            Filter {practiceCount} original multiple-choice and numeric problems by subject,
            difficulty, exam focus, and completion status. Each problem includes progressive hints,
            automatic grading, and a complete worked solution.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
            <Link
              href="/practice"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-border px-4 font-medium text-foreground transition-colors duration-150 hover:border-foreground"
            >
              Open practice bank
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/quiz/equilibrium" className="link">
              Equilibrium quiz
            </Link>
          </div>
        </div>

        <div className="space-y-4 border-t border-border pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <h2 className="section-heading">2027 dates &amp; format</h2>
          <p className="text-ui text-muted-foreground">
            ACS lists the Local Exam window for February 27 to March 2, 2027 and the National Exam
            for April 16 to 18, 2027. Both are delivered on a secure online platform with in-person
            proctoring. Confirm exact session times with your local ACS coordinator.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
            <Link href="/usnco-2027" className="link inline-flex items-center gap-1">
              2027 schedule &amp; FAQ
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
            <Link href="/resources" className="link">
              Official ACS links &amp; textbooks
            </Link>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}