import type { LessonMeta } from "./types";

/** Meta description at or under 160 characters. Lesson titles keep descriptions unique. */
export function lessonDescription(title: string, blurb: string, subject: string): string {
  const primary = `${title}. ${blurb}`.replace(/\s+/g, " ").trim();
  const withSubject = `${primary} Free USNCO lesson on ${subject.toLowerCase()}.`;
  if (withSubject.length <= 160) return withSubject;
  if (primary.length <= 160) return primary;
  return clampMetaDescription(primary, 160);
}

export function clampMetaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > 80 ? cut.slice(0, space) : cut).replace(/[.,;: ]+$/, "");
}

export function lessonPageSeo(meta: LessonMeta, subjectTitle: string, blurb: string) {
  return {
    // Short chapter names ("Kc and Kp") say nothing about the exam in a search result.
    title: meta.title.length <= 30 ? `${meta.title}: chemistry olympiad lesson` : meta.title,
    description: lessonDescription(meta.title, blurb, subjectTitle),
    path: `/lessons/${meta.slug}`,
  };
}
