import { getPublishedLessons, lessons, subjectAreas, units } from "../../content/curriculum";
import type { LessonMeta, PathId, UnitMeta } from "./types";

export const pathNavLabels: Record<PathId, string> = {
  foundations: "Foundations",
  local: "Local Exam",
  national: "National Exam",
};

export const pathHeadlines: Record<PathId, string> = {
  foundations: "Foundations study path",
  local: "USNCO Local Exam study path",
  national: "National Exam study path",
};

export const pathMetaTitles: Record<PathId, string> = {
  foundations: "USNCO Foundations study plan",
  local: "USNCO Local Exam study plan 2027",
  national: "USNCO National Exam study plan",
};

export const pathDescriptions: Record<PathId, string> = {
  foundations:
    "Learn to move between masses and particles, fill orbitals and reason about the quality of a measurement.",
  local:
    "Build speed on core calculations and practice using evidence to distinguish plausible answers. Then use the cross-topic review below to prepare for a full paper.",
  national:
    "Connect rate data, equilibrium and free energy. Work through longer calculations, then try the linked ACS questions with your reasoning on paper.",
};

export const pathMetaDescriptions: Record<PathId, string> = {
  ...pathDescriptions,
  local:
    "Prepare for the 2027 USNCO Local Exam with lessons, worked examples and past exam questions on gases, bonding, redox and more.",
};

export function studyPathHref(path: PathId): string {
  return `/study/${path}`;
}

/** First published lesson in curriculum order on this path overview. */
export function getRecommendedStart(path: PathId): LessonMeta | undefined {
  for (const group of getSubjectGroupsForPath(path)) {
    for (const unit of group.units) {
      for (const slug of unit.lessonSlugs) {
        const l = lessons.find((x) => x.slug === slug && x.status === "published");
        if (l) return l;
      }
    }
  }
  return getPublishedLessons().find((x) => x.path === path);
}

export type SubjectGroup = {
  subjectId: string;
  subjectTitle: string;
  units: UnitMeta[];
};

/** Units on a path grouped by subject (study order preserved). */
export function getSubjectGroupsForPath(path: PathId): SubjectGroup[] {
  const pathUnits = units.filter((u) => {
    if (u.path !== path) return false;
    return u.lessonSlugs.some(
      (slug) => lessons.find((l) => l.slug === slug)?.status === "published",
    );
  });
  const groups: SubjectGroup[] = [];
  for (const unit of pathUnits) {
    const area = subjectAreas.find((s) => s.id === unit.subjectAreaId);
    let g = groups.find((x) => x.subjectId === unit.subjectAreaId);
    if (!g) {
      g = {
        subjectId: unit.subjectAreaId,
        subjectTitle: area?.title ?? unit.subjectAreaId,
        units: [],
      };
      groups.push(g);
    }
    g.units.push(unit);
  }
  return groups;
}

export function pathFromPathname(pathname: string): PathId | null {
  if (pathname.startsWith("/study/foundations")) return "foundations";
  if (pathname.startsWith("/study/local")) return "local";
  if (pathname.startsWith("/study/national")) return "national";
  if (pathname.startsWith("/lessons/")) {
    const slug = pathname.replace("/lessons/", "").split("/")[0];
    return lessons.find((l) => l.slug === slug)?.path ?? null;
  }
  return null;
}
/** Follow the same sequence on the home page, path outlines and lesson footers. */
export const studySequence = (["foundations", "local", "national"] as const)
  .flatMap((path) => getSubjectGroupsForPath(path))
  .flatMap((group) => group.units)
  .flatMap((unit) => unit.lessonSlugs)
  .map((slug) => lessons.find((row) => row.slug === slug))
  .filter((row): row is LessonMeta => row?.status === "published");

/** Continue an unfinished visit, then prefer the next unread lesson in the same sequence. */
export function nextLesson(
  progress: Pick<import("./types").ProgressState, "completedLessons" | "lastLessonSlug">,
) {
  const last = studySequence.findIndex((l) => l.slug === progress.lastLessonSlug);
  const unread = (lesson: LessonMeta) => !progress.completedLessons.includes(lesson.slug);
  return studySequence.slice(Math.max(last, 0)).find(unread) ?? studySequence.find(unread);
}
