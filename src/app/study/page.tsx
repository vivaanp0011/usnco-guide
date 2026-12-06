import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedLessons } from "../../../content/curriculum";
import { JsonLd } from "@/components/JsonLd";
import {
  getSubjectGroupsForPath,
  pathDescriptions,
  pathHeadlines,
  pathNavLabels,
  studyPathHref,
} from "@/lib/study-paths";
import { subjectShortLabel } from "@/lib/labels";
import type { PathId } from "@/lib/types";
import { breadcrumbList, itemListNode, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";

const paths: PathId[] = ["foundations", "local", "national"];
const numerals: Record<PathId, string> = {
  foundations: "I",
  local: "II",
  national: "III",
};
const title = "USNCO study paths";
const description =
  "Three USNCO study paths: Foundations, the Local Exam, and the National Exam. Each path links lessons in order.";
const path = "/study";

export const metadata = pageMetadata({ title, description, path });

export default function StudyIndexPage() {
  const published = getPublishedLessons();

  return (
    <div>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({ name: title, description, path }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Study paths", path },
          ]),
          itemListNode({
            name: title,
            path,
            items: paths.map((id) => ({
              name: pathHeadlines[id],
              path: studyPathHref(id),
            })),
          }),
        ])}
      />
      <header className="pb-10">
        <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="link">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>Study paths</li>
          </ol>
        </nav>
        <h1 className="page-title mt-4">USNCO study paths</h1>
        <p className="mt-4 max-w-2xl text-prose text-muted-foreground">{description}</p>
      </header>

      <ol className="divide-y divide-border border-y border-border">
        {paths.map((id) => {
          const pathLessons = published.filter((l) => l.path === id);
          const minutes = pathLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);
          const groups = getSubjectGroupsForPath(id);
          return (
            <li
              key={id}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="font-[family-name:var(--font-display)] text-lg italic text-muted-foreground lg:col-span-1">
                {numerals[id]}
              </div>
              <div className="lg:col-span-3">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-foreground">
                  <Link href={studyPathHref(id)} className="hover:underline underline-offset-4">
                    {pathNavLabels[id]}
                  </Link>
                </h2>
                <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
                  {pathLessons.length} lessons · ~{Math.max(1, Math.round(minutes / 60))} hr
                </p>
              </div>
              <div className="lg:col-span-6">
                <p className="text-ui text-muted-foreground">{pathDescriptions[id]}</p>
                <p className="mt-3 text-ui-meta text-foreground/80">
                  {groups.map((g) => subjectShortLabel(g.subjectId)).join(" · ")}
                </p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href={studyPathHref(id)}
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
    </div>
  );
}
