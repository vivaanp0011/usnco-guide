import Link from "next/link";
import { getPublishedLessons } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { pathNavLabels, studyPathHref, getSubjectGroupsForPath } from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import type { PathId } from "@/lib/types";
import { HomeResume } from "./HomeResume";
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
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absolute: true,
});

const paths: PathId[] = ["foundations", "local", "national"];

const pathBlurbs: Record<PathId, string> = {
  foundations: "Build the chemistry basics you’ll use throughout the guide.",
  local: "Review key topics and practice multiple-choice problems.",
  national:
    "Work through deeper explanations and longer problems. Coverage is still growing for some National Exam topics.",
};

export default function HomePage() {
  const published = getPublishedLessons();
  const practiceCount = allProblems.filter(
    (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
  ).length;

  return (
    <div className="space-y-16 pb-8">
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
      <header className="relative -mx-4 border-b border-border px-4 pb-14 pt-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.08),transparent)]" />
        <div className="relative">
          <GlassHeroTitle />
          <p className="mt-6 max-w-xl text-prose text-muted-foreground">
            Free chemistry lessons and practice for the USNCO Local and National Exams.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/diagnostic"
              className={cn(
                "inline-flex h-10 items-center rounded-md border border-foreground bg-foreground px-5 text-sm font-medium text-background transition-transform hover:scale-[1.02] active:scale-[0.98]",
              )}
            >
              Take the 13-question diagnostic
            </Link>
            <HomeContinue />
            <Link
              href="/study/foundations"
              className="inline-flex h-10 items-center rounded-md border border-border px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-muted"
            >
              Start learning
            </Link>
            <HomeResume />
          </div>
        </div>
      </header>

      <FadeInSection>
        <h2 className="section-heading">Study paths</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path}
              href={studyPathHref(path)}
              className="hover-lift block rounded-md border border-border bg-card px-4 py-4"
            >
              <p className="font-semibold text-foreground">{pathNavLabels[path]}</p>
              <p className="mt-2 text-ui text-muted-foreground">{pathBlurbs[path]}</p>
            </Link>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection delay={80}>
        <h2 className="section-heading">Curriculum by path</h2>
        <p className="mt-2 text-ui text-muted-foreground">
          {published.length} lessons · {practiceCount} practice problems
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {paths.map((path) => {
            const groups = getSubjectGroupsForPath(path);
            return (
              <div key={path} className="hover-lift rounded-md border border-border bg-card px-4 py-3">
                <h3 className="text-ui font-semibold">
                  <Link href={studyPathHref(path)} className="link">
                    {pathNavLabels[path]}
                  </Link>
                </h3>
                <ul className="mt-2 space-y-1 border-t border-border pt-2">
                  {groups.map((g) => (
                    <li key={g.subjectId}>
                      <Link
                        href={`${studyPathHref(path)}#${g.subjectId}`}
                        className="link block text-ui text-muted-foreground hover:text-foreground"
                      >
                        {subjectShortLabel(g.subjectId)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-ui">
          <Link href="/curriculum" className="link">
            Full curriculum table
          </Link>
          <Link href="/lessons" className="link">
            All lessons
          </Link>
          <Link href="/study" className="link">
            Study paths
          </Link>
        </p>
      </FadeInSection>

      <FadeInSection delay={120} className="border-t border-border pt-12">
        <h2 className="section-heading">Practice</h2>
        <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
          Filter problems by subject, difficulty, and format.
        </p>
        <Link
          href="/practice"
          className="mt-4 inline-flex h-10 items-center rounded-md border border-border px-5 text-sm font-medium transition-colors hover:border-foreground hover:bg-muted"
        >
          Open practice
        </Link>
      </FadeInSection>

      <FadeInSection delay={140} className="border-t border-border pt-12">
        <h2 className="section-heading">2027 exam dates</h2>
        <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
          The Local Exam window is February 27 to March 2, 2027. The National Exam is April 16 to 18,
          2027. Both use a secure online platform with in-person proctoring. ACS says the schedule can
          change.
        </p>
        <Link href="/usnco-2027" className="link mt-3 inline-block text-ui">
          2027 dates and format
        </Link>
      </FadeInSection>

      <FadeInSection delay={160} className="border-t border-border pt-12">
        <h2 className="section-heading">About the exam</h2>
        <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
          The U.S. National Chemistry Olympiad is run by the American Chemical Society. This guide is
          independent study material—not official ACS content.
        </p>
        <Link href="/resources" className="link mt-3 inline-block text-ui">
          Exam format and sources →
        </Link>
      </FadeInSection>
    </div>
  );
}