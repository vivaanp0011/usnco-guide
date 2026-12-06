import { notFound } from "next/navigation";
import { lessons } from "../../../../content/curriculum";
import {
  getRecommendedStart,
  getSubjectGroupsForPath,
  pathDescriptions,
  pathNavLabels,
} from "@/lib/study-paths";
import type { PathId } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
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
    title: `${pathNavLabels[id]} study path`,
    description: pathDescriptions[id],
    path: `/study/${id}`,
  });
}

export default async function StudyPathPage({ params }: Props) {
  const { path: raw } = await params;
  if (!valid.includes(raw as PathId)) notFound();
  const path = raw as PathId;
  const start = getRecommendedStart(path);
  const groups = getSubjectGroupsForPath(path);

  return (
    <StudyPathClient
      path={path}
      title={pathNavLabels[path]}
      description={pathDescriptions[path]}
      startSlug={start?.slug}
      startTitle={start?.title}
      groups={groups.map((g) => ({
        subjectId: g.subjectId,
        subjectTitle: g.subjectTitle,
        units: g.units.map((u) => ({
          id: u.id,
          title: u.title,
          description: u.description,
          lessons: u.lessonSlugs
            .map((slug) => lessons.find((l) => l.slug === slug))
            .filter(Boolean)
            .map((l) => ({
              slug: l!.slug,
              title: l!.title,
              status: l!.status,
              estimatedMinutes: l!.estimatedMinutes,
              difficulty: l!.difficulty,
            })),
        })),
      }))}
    />
  );
}