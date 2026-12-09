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

export const pathHeadlines: Record<PathId, string> = {
  foundations: "Foundations study path",
  local: "USNCO Local Exam study path",
  national: "National Exam study path",
};

export const pathMetaTitles: Record<PathId, string> = {
  foundations: "Foundations study path",
  local: "Local Exam study path for 2027",
  national: "National Exam study path",
};

/** Visible introductions. Meta descriptions are shorter where the page copy runs long. */
export const pathDescriptions: Record<PathId, string> = {
  foundations:
    "Build the core quantitative and laboratory fundamentals used throughout the guide: mole conversions, quantum numbers and electron configurations, and lab measurement and error.",
  local:
    "Review key topics and practice multiple-choice problems for Local Exam topics. The 2027 Local Exam is 60 multiple-choice questions in 110 minutes, February 27 to March 2, with in-person proctoring on a secure online platform.",
  national:
    "Deeper lessons and multiple-choice practice for equilibrium, acids, thermodynamics, kinetics, electrochemistry, and organic mechanisms. This path does not yet include National Part II written problems or Part III lab practicals.",
};

export const pathMetaDescriptions: Record<PathId, string> = {
  foundations: pathDescriptions.foundations,
  local:
    "USNCO Local Exam study path for 2027: lessons and multiple-choice practice. The Local Exam window is February 27 to March 2, 2027.",
  national:
    "National Exam lessons on equilibrium, acids, thermodynamics, kinetics, and organic mechanisms. Part II written work and Part III lab practicals are not in this guide yet.",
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