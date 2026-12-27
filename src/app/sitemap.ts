import type { MetadataRoute } from "next";
import { getPublishedLessons } from "../../content/curriculum";
import { writtenIndex } from "../../content/written-index";
import { site } from "../../content/site";
import { practiceTopicIds } from "@/lib/problem-topic-index";

const staticPaths = [
  "/",
  "/curriculum",
  "/diagnostic",
  "/practice",
  "/practice/review",
  "/practice/exam",
  "/practice/written",
  ...writtenIndex.map((row) => "/practice/written/" + row.slug),
  ...practiceTopicIds.map((topic) => `/practice/${topic}`),
  "/quiz/equilibrium",
  "/reference",
  "/resources",
  "/usnco-2027",
  "/how-to-study-for-usnco",
  "/about",
  "/study",
  "/lessons",
  "/study/foundations",
  "/study/local",
  "/study/national",
];

/** Update when curriculum, lessons, or problem banks receive substantive edits. */
const CONTENT_LAST_MODIFIED = new Date("2026-12-27");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_LAST_MODIFIED;
  const paths = [
    ...staticPaths,
    ...getPublishedLessons().map((lesson) => `/lessons/${lesson.slug}`),
  ];

  return paths.map((path) => ({
    url: path === "/" ? site.productionUrl : `${site.productionUrl}${path}`,
    lastModified,
    changeFrequency: path.startsWith("/lessons/") ? "monthly" : "weekly",
    priority:
      path === "/" ? 1 : path === "/usnco-2027" || path === "/how-to-study-for-usnco" ? 0.9 : path.startsWith("/lessons/") ? 0.6 : 0.8,
  }));
}
