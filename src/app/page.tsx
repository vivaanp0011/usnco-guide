import Link from "next/link";
import { getPublishedLessons } from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { pathNavLabels, studyPathHref, getSubjectGroupsForPath } from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import type { PathId } from "@/lib/types";
import { HomeResume } from "./HomeResume";
import { HomeContinue } from "./HomeContinue";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
    <div className="space-y-12">
      <header className="space-y-4 border-b border-border pb-10">
        <h1 className="page-title max-w-2xl">USNCO Guide</h1>
        <p className="max-w-2xl text-prose text-muted-foreground">
          Free chemistry lessons and practice for the USNCO Local and National Exams. Start with the
          basics or choose the topics you need to review.
        </p>
        <HomeContinue />
        <div className="flex flex-wrap gap-2 pt-1">
          <Link href="/study/foundations" className={cn(buttonVariants())}>
            Start learning
          </Link>
          <HomeResume />
        </div>
      </header>

      <section>
        <h2 className="section-heading">Study paths</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {paths.map((path) => (
            <Link
              key={path}
              href={studyPathHref(path)}
              className="block rounded-md border border-border bg-card px-4 py-4 hover:border-primary/40"
            >
              <p className="font-semibold text-foreground">{pathNavLabels[path]}</p>
              <p className="mt-2 text-ui text-muted-foreground">{pathBlurbs[path]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading">Curriculum by path</h2>
        <p className="mt-2 text-ui text-muted-foreground">
          {published.length} lessons · {practiceCount} practice problems
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {paths.map((path) => {
            const groups = getSubjectGroupsForPath(path);
            return (
              <div
                key={path}
                className="rounded-md border border-border bg-card px-4 py-3"
              >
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
        <p className="mt-4 text-ui">
          <Link href="/curriculum" className="link">
            Full curriculum table
          </Link>
        </p>
      </section>

      <section className="border-t border-border pt-10">
        <h2 className="section-heading">Practice</h2>
        <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
          Filter problems by subject, difficulty, and format. Open a row to work the question with
          hints, grading, and full solutions.
        </p>
        <Link href="/practice" className={cn(buttonVariants({ variant: "outline" }), "mt-4 inline-flex")}>
          Open practice
        </Link>
      </section>

      <section className="border-t border-border pt-10">
        <h2 className="section-heading">About the exam</h2>
        <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
          The U.S. National Chemistry Olympiad is run by the American Chemical Society. This guide is
          independent study material—not official ACS content.
        </p>
        <Link href="/resources" className="link mt-3 inline-block text-ui">
          Exam format and sources →
        </Link>
      </section>
    </div>
  );
}