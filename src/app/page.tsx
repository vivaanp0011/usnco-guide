import Link from "next/link";
import {
  getPublishedLessons,
  lessons,
  pathLabels,
  subjectAreas,
  units,
} from "../../content/curriculum";
import { allProblems } from "../../content/problems";
import { site } from "../../content/site";
import { equilibriumProblems } from "../../content/problems/equilibrium";
import { problemTitle } from "@/lib/problem-display";
import { MathText } from "@/components/MathText";
import { HomeResume } from "./HomeResume";
import type { PathId } from "@/lib/types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const paths: PathId[] = ["foundations", "local", "national"];

export default function HomePage() {
  const published = getPublishedLessons();
  const practiceCount = allProblems.filter(
    (p) => !p.id.startsWith("diag-") && !p.id.startsWith("eq-quiz-"),
  ).length;
  const sample = equilibriumProblems[0];

  return (
    <div className="space-y-10">
      <header className="space-y-4 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Independent ACS-aligned study guide
        </p>
        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">{site.name}</h1>
        <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground">
          Free lessons and practice for students moving from first-year chemistry toward the U.S.
          National Chemistry Olympiad Local and National Exams. Each lesson lists prerequisites,
          worked examples, checks, and linked problems with full solutions.
        </p>
        <HomeResume />
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href={
              published.find((l) => l.slug === "mole-map")?.status === "published"
                ? "/lessons/mole-map"
                : "/lessons/dynamic-equilibrium"
            }
            className={cn(buttonVariants({ size: "default" }))}
          >
            Start learning
          </Link>
          <Link href="/curriculum#foundations" className={cn(buttonVariants({ variant: "outline" }))}>
            Beginners
          </Link>
          <Link href="/curriculum#local" className={cn(buttonVariants({ variant: "outline" }))}>
            Local Exam prep
          </Link>
          <Link href="/curriculum#national" className={cn(buttonVariants({ variant: "outline" }))}>
            National Exam prep
          </Link>
          <Link href="/diagnostic" className={cn(buttonVariants({ variant: "ghost" }))}>
            Diagnostic
          </Link>
        </div>
        <p className="text-sm text-muted-foreground">
          {published.length} published lesson{published.length === 1 ? "" : "s"} ·{" "}
          {practiceCount} practice items in bank (excluding full diagnostic set) ·{" "}
          {units.length} curriculum units mapped
        </p>
      </header>

      <section>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-semibold">Curriculum</h2>
          <Link href="/curriculum" className="link text-sm">
            Full table
          </Link>
        </div>
        <div className="mt-3 overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Path</th>
                <th className="px-3 py-2 font-medium">Subject</th>
                <th className="px-3 py-2 font-medium">Published</th>
              </tr>
            </thead>
            <tbody>
              {subjectAreas.map((area) => {
                const areaLessons = lessons.filter((l) => l.subjectAreaId === area.id);
                const pub = areaLessons.filter((l) => l.status === "published").length;
                const path = areaLessons[0]?.path ?? "foundations";
                return (
                  <tr key={area.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2 text-muted-foreground">{pathLabels[path]}</td>
                    <td className="px-3 py-2">
                      <Link href={`/curriculum#${area.id}`} className="link font-medium">
                        {area.title}
                      </Link>
                    </td>
                    <td className="px-3 py-2 tabular-nums text-muted-foreground">
                      {pub} / {areaLessons.length}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-md border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Sample problem</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          From the equilibrium bank — open practice for hints and grading.
        </p>
        <p className="mt-2 text-sm font-medium text-foreground">{problemTitle(sample)}</p>
        <div className="mt-2 text-[1.0625rem] leading-relaxed">
          <MathText>{sample.question}</MathText>
        </div>
        <Link
          href={`/practice?ids=${sample.id}`}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4 inline-flex")}
        >
          Try on practice page
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {paths.map((path) => {
          const count = published.filter((l) => l.path === path).length;
          return (
            <div key={path} className="rounded-md border border-border px-4 py-3">
              <p className="text-sm font-medium">{pathLabels[path]}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{count}</p>
              <p className="text-xs text-muted-foreground">published lessons</p>
            </div>
          );
        })}
      </section>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Created by{" "}
        <a href={site.authorUrl} className="link">
          {site.author}
        </a>
        . Source:{" "}
        <a href={site.githubUrl} className="link">
          {site.githubRepo}
        </a>{" "}
        (MIT). Not affiliated with or endorsed by the American Chemical Society; exam names refer to
        public ACS USNCO program descriptions only.
      </p>
    </div>
  );
}