import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedLessons } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { pathNavLabels, studyPathHref, getSubjectGroupsForPath } from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import type { PathId } from "@/lib/types";
import { HomeContinue } from "./HomeContinue";
import { LocalExamCountdown } from "./LocalExamCountdown";
import { HomeQuickExample } from "./HomeQuickExample";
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

const pathBlurbs: Record<PathId, string> = {
  foundations:
    "Core quantitative and lab fundamentals: mole conversions, quantum numbers and electron configurations, and laboratory measurement and error.",
  local:
    "Focused subject reviews and multiple-choice practice for Local Exam topics across solutions, periodic trends, bonding, gases, thermochemistry, redox, descriptive chemistry, and organic basics.",
  national:
    "Deeper lessons for equilibrium, acids, thermodynamics, kinetics, and organic mechanisms. Part II written problems and Part III lab practicals are not in this guide yet.",
};

export default function HomePage() {
  const published = getPublishedLessons();
  const practiceCount = allProblems.filter(
    (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
  ).length;
  const totalHours = Math.round(published.reduce((sum, l) => sum + l.estimatedMinutes, 0) / 60);

  return (
    <div className="space-y-16">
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

      <header className="grid gap-10 border-b border-border pb-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-8 lg:pr-12">
          <GlassHeroTitle />
          <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-medium text-foreground">
            Learn the chemistry. Practice the problems. Know what to study next.
          </p>
          <p className="mt-3 max-w-xl text-prose text-muted-foreground">
            A clear starting point for USNCO preparation. Read a topic, work through examples, and
            practice with hints and full solutions—no account required.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/diagnostic"
              className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85"
            >
              Take the 13-question diagnostic
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/lessons"
              className="inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-md border border-input px-5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground"
            >
              Browse lessons by topic
            </Link>
            <Link href="/practice" className="link px-1 text-sm">
              Practice bank
            </Link>
          </div>
          <HomeContinue />
        </div>

        <aside
          aria-label="Guide overview"
          className="flex flex-col justify-end lg:col-span-4 lg:border-l lg:border-border lg:pl-10"
        >
          <dl className="divide-y divide-border border-t border-border lg:border-t-0">
            <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
              <dt className="text-ui-meta text-muted-foreground">Published lessons</dt>
              <dd className="font-mono text-sm tabular-nums text-foreground">
                {published.length} (~{totalHours} hr)
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-ui-meta text-muted-foreground">Practice problems</dt>
              <dd className="font-mono text-sm tabular-nums text-foreground">
                {practiceCount}
              </dd>
            </div>
            <LocalExamCountdown />
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-ui-meta text-muted-foreground">2027 Local Exam</dt>
              <dd className="font-mono text-sm tabular-nums text-foreground">Feb 27 – Mar 2</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
              <dt className="text-ui-meta text-muted-foreground">2027 National Exam</dt>
              <dd className="font-mono text-sm tabular-nums text-foreground">Apr 16 – 18</dd>
            </div>
          </dl>
        </aside>
      </header>

      <HomeQuickExample />

      <FadeInSection>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="section-heading">Study paths</h2>
            <p className="mt-1 text-ui-meta text-muted-foreground">
              Recommended order from fundamentals through Local and National Exam topics.
            </p>
          </div>
          <Link href="/lessons" className="link text-ui-meta">
            All lessons by subject
          </Link>
        </div>

        <ol className="mt-5 divide-y divide-border border-y border-border">
          {paths.map((path, idx) => {
            const groups = getSubjectGroupsForPath(path);
            const pathLessons = published.filter((l) => l.path === path);
            const pathMins = pathLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);
            return (
              <li
                key={path}
                className="grid gap-4 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <div className="font-mono text-xs tabular-nums text-muted-foreground lg:col-span-1">
                  0{idx + 1}
                </div>

                <div className="lg:col-span-3">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-medium tracking-tight text-foreground">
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
                  <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-ui-meta text-muted-foreground">
                    {groups.map((g, i) => (
                      <span key={g.subjectId} className="inline-flex items-center gap-2">
                        {i > 0 ? <span aria-hidden>·</span> : null}
                        <Link
                          href={`${studyPathHref(path)}#${g.subjectId}`}
                          className="text-foreground/85 transition-colors hover:text-foreground hover:underline underline-offset-4"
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

      <FadeInSection delay={60} className="grid gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="space-y-4 lg:pr-12">
          <h2 className="section-heading">Practice problems</h2>
          <p className="text-ui text-muted-foreground">
            Filter {practiceCount} original multiple-choice and numeric problems by subject,
            difficulty, exam focus, and status. Every problem includes hints, grading, and a worked
            solution.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
            <Link
              href="/practice"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-input px-4 font-medium text-foreground transition-colors duration-150 hover:border-foreground"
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
          <h2 className="section-heading">2027 dates &amp; review status</h2>
          <p className="text-ui text-muted-foreground">
            ACS lists the Local Exam window for February 27 to March 2, 2027 and the National Exam
            for April 16 to 18, 2027. Both use a secure online platform with in-person proctoring.
            Confirm exact session times with your local ACS coordinator.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
            <Link href="/usnco-2027" className="link inline-flex items-center gap-1">
              2027 schedule &amp; FAQ
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
            <Link href="/resources" className="link">
              Exam format &amp; how content is checked
            </Link>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}