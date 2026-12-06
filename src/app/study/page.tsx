import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import {
  pathDescriptions,
  pathHeadlines,
  pathNavLabels,
  studyPathHref,
} from "@/lib/study-paths";
import type { PathId } from "@/lib/types";
import { breadcrumbList, itemListNode, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";

const paths: PathId[] = ["foundations", "local", "national"];
const title = "USNCO study paths";
const description =
  "Three USNCO study paths: Foundations, the Local Exam, and the National Exam. Each path links lessons in order.";
const path = "/study";

export const metadata = pageMetadata({ title, description, path });

export default function StudyIndexPage() {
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
      <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="link">
              Home
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>Study paths</li>
        </ol>
      </nav>
      <h1 className="page-title mt-3">USNCO study paths</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">{description}</p>
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {paths.map((id) => (
          <Link
            key={id}
            href={studyPathHref(id)}
            className="hover-lift block rounded-md border border-border bg-card px-4 py-4"
          >
            <p className="font-semibold text-foreground">{pathNavLabels[id]}</p>
            <p className="mt-2 text-ui text-muted-foreground">{pathDescriptions[id]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
