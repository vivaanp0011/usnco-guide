import type { Metadata } from "next";
import { site } from "../../content/site";

export const defaultTitle = "USNCO Guide · Free Chemistry Olympiad Lessons and Practice";

export const defaultDescription =
  "Prepare for the USNCO Local and National Exams with free chemistry lessons, interactive models, worked examples, timed papers and practice problems.";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "The USNCO Guide, a free study guide for the U.S. National Chemistry Olympiad",
} as const;

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return site.productionUrl;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.productionUrl}${normalized}`;
}

export const authorPerson = {
  "@type": "Person",
  name: site.author,
  url: site.authorUrl,
} as const;

export function learningResourceNode({
  name,
  description,
  path,
  learningResourceType = "Study guide",
}: {
  name: string;
  description: string;
  path: string;
  learningResourceType?: string;
}) {
  return {
    "@type": "LearningResource",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "en",
    isAccessibleForFree: true,
    learningResourceType,
    educationalLevel: "High school",
    about: {
      "@type": "Thing",
      name: "U.S. National Chemistry Olympiad",
    },
    author: authorPerson,
    provider: authorPerson,
    license: "https://opensource.org/licenses/MIT",
  };
}

export function pageLearningResource(opts: {
  name: string;
  description: string;
  path: string;
  learningResourceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    ...learningResourceNode(opts),
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListNode({
  name,
  path,
  items,
}: {
  name: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

/** One script, several schema nodes, each with this page's own url. */
export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function websiteNode(description: string) {
  return {
    "@type": "WebSite",
    name: site.name,
    url: site.productionUrl,
    description,
    inLanguage: "en",
    publisher: authorPerson,
  };
}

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
