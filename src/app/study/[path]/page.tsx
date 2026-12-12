import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import {
  pathHeadlines,
  pathMetaDescriptions,
  pathMetaTitles,
  studyPathHref,
} from "@/lib/study-paths";
import type { PathId } from "@/lib/types";
import { breadcrumbList, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";
import { StudyPathClient } from "./StudyPathClient";

const valid: PathId[] = ["foundations", "local", "national"];

type Props = { params: Promise<{ path: string }> };

export function generateStaticParams() {
  return valid.map((path) => ({ path }));
}

export async function generateMetadata({ params }: Props) {
  const { path } = await params;
  if (!valid.includes(path as PathId)) return { title: "Study path" };
  const id = path as PathId;
  return pageMetadata({
    title: pathMetaTitles[id],
    description: pathMetaDescriptions[id],
    path: `/study/${id}`,
  });
}

export default async function StudyPathPage({ params }: Props) {
  const { path: raw } = await params;
  if (!valid.includes(raw as PathId)) notFound();
  const path = raw as PathId;
  const headline = pathHeadlines[path];
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({
            name: headline,
            description: pathMetaDescriptions[path],
            path: studyPathHref(path),
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Study paths", path: "/study" },
            { name: headline, path: studyPathHref(path) },
          ]),
        ])}
      />
      <StudyPathClient path={path} />
    </>
  );
}
