import {
  getPublishedLessons,
  lessons,
  subjectAreas,
  units,
} from "../../content/curriculum";
import type { LessonMeta, PathId, UnitMeta } from "./types";

export const pathNavLabels: Record<PathId, string> = {
  foundations: "Foundations",
  local: "Local Exam",
  national: "National Exam",
};

export const pathDescriptions: Record<PathId, string> = {
  foundations:
    "Build the chemistry basics you’ll use throughout the guide—stoichiometry, structure, gases, and lab skills.",
  local:
    "Review key topics and practice multiple-choice style problems aligned with Local Exam depth.",
  national:
    "Work through deeper explanations and longer problems for equilibrium, thermodynamics, organic mechanisms, and related topics. Organic and electrochemistry coverage is growing—not every National Exam topic is here yet.",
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