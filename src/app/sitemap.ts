import type { MetadataRoute } from "next";
import { getPublishedLessons } from "../../content/curriculum";
import { site } from "../../content/site";
import { practiceTopicIds } from "@/lib/problem-topic-index";

const staticPaths = [
  "/",
  "/curriculum",
  "/diagnostic",
  "/practice",
  ...practiceTopicIds.map((topic) => `/practice/${topic}`),
  "/progress",
  "/quiz/equilibrium",
  "/resources",
  "/usnco-2027",
  "/study",
  "/lessons",
  "/study/foundations",
  "/study/local",
  "/study/national",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-06");
  const paths = [
    ...staticPaths,
    ...getPublishedLessons().map((lesson) => `/lessons/${lesson.slug}`),
  ];

  return paths.map((path) => ({
    url: path === "/" ? site.productionUrl : `${site.productionUrl}${path}`,
    lastModified,
    changeFrequency: path.startsWith("/lessons/") ? "monthly" : "weekly",
    priority:
      path === "/" ? 1 : path === "/usnco-2027" ? 0.9 : path.startsWith("/lessons/") ? 0.6 : 0.8,
  }));
}
