import Link from "next/link";
import { lessons, subjectAreas } from "../../../content/curriculum";
import { pathNavLabels } from "@/lib/study-paths";

const published = lessons.filter((lesson) => lesson.status === "published");

export function ProgressCatalog() {
  const groups = subjectAreas
    .map((area) => ({
      area,
      lessons: published.filter((lesson) => lesson.subjectAreaId === area.id),
    }))
    .filter((group) => group.lessons.length > 0);

  return (
    <section className="mt-10 border-t border-border pt-8" aria-labelledby="progress-lessons">
      <h2 id="progress-lessons" className="section-heading">
        Lessons in this guide
      </h2>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        Published lessons by subject. Checkmarks for lessons you have marked as read appear above and stay in this browser.
      </p>
      <div className="mt-6 space-y-8">
        {groups.map(({ area, lessons: areaLessons }) => (
          <section key={area.id} aria-labelledby={`progress-${area.id}`}>
            <h3 id={`progress-${area.id}`} className="subheading">
              {area.title}
            </h3>
            <p className="mt-1 text-ui-meta text-muted-foreground">{area.description}</p>
            <ul className="mt-2 divide-y divide-border">
              {areaLessons.map((lesson) => (
                <li key={lesson.slug} className="py-2 text-ui">
                  <Link href={`/lessons/${lesson.slug}`} className="link font-medium">
                    {lesson.title}
                  </Link>
                  <span className="text-muted-foreground"> · {pathNavLabels[lesson.path]}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
