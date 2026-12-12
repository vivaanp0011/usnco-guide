import Link from "next/link";
import { getPublishedLessons } from "../../../content/curriculum";
import { JsonLd } from "@/components/JsonLd";
import { LessonDirectory } from "./LessonDirectory";
import {
  breadcrumbList,
  itemListNode,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
} from "@/lib/seo";

const published = getPublishedLessons();
const title = "USNCO chemistry lessons";
const description =
  "Free USNCO lessons by subject, from stoichiometry and atomic structure through equilibrium, acids, redox, and organic chemistry.";
const path = "/lessons";

export const metadata = pageMetadata({ title, description, path });

export default function LessonsIndexPage() {
  return (
    <div>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({ name: title, description, path }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Lessons", path },
          ]),
          itemListNode({
            name: title,
            path,
            items: published.map((lesson) => ({
              name: lesson.title,
              path: `/lessons/${lesson.slug}`,
            })),
          }),
        ])}
      />
      <header className="page-intro">
        <p className="eyebrow">Lesson library</p>
        <h1 className="page-title">Chemistry by subject</h1>
        <p>
          Search for a skill or explore an interactive model. For a suggested order, follow a{" "}
          <Link href="/study" className="link">
            study path
          </Link>
          . Time estimates include practice.
        </p>
      </header>
      <LessonDirectory />
    </div>
  );
}
