import type { Metadata } from "next";
import { site } from "../../content/site";

export const defaultTitle =
  "USNCO Guide: Free Study Guide for the U.S. National Chemistry Olympiad";

export const defaultDescription =
  "Free chemistry lessons, practice problems, and a 13-question diagnostic for the USNCO Local and National Exams. Independent of the American Chemical Society.";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "The USNCO Guide, a free study guide for the U.S. National Chemistry Olympiad",
} as const;

export const learningResourceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: site.name,
  description: defaultDescription,
  url: site.productionUrl,
  inLanguage: "en",
  isAccessibleForFree: true,
  learningResourceType: "Study guide",
  educationalLevel: "High school",
  teaches: "Chemistry for the U.S. National Chemistry Olympiad Local and National Exams",
  about: {
    "@type": "Thing",
    name: "U.S. National Chemistry Olympiad",
  },
  author: {
    "@type": "Person",
    name: site.author,
    url: site.authorUrl,
  },
  provider: {
    "@type": "Person",
    name: site.author,
    url: site.authorUrl,
  },
  license: "https://opensource.org/licenses/MIT",
};

/** Unique title, description, canonical, and social tags for one route. */
export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use for the homepage so the title template does not append the site name twice. */
  absolute?: boolean;
}): Metadata {
  const socialTitle = absolute ? title : `${title} · USNCO Guide`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: socialTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
