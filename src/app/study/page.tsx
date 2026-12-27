import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StudyPaths } from "@/components/StudyPaths";
import { JsonLd } from "@/components/JsonLd";
import { pathHeadlines, studyPathHref } from "@/lib/study-paths";
import type { PathId } from "@/lib/types";
import {
  breadcrumbList,
  itemListNode,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
} from "@/lib/seo";

const paths: PathId[] = ["foundations", "local", "national"];
const title = "USNCO study paths";
const description =
  "Three USNCO study paths: Foundations, the Local Exam, and the National Exam. Each path links lessons in order.";
const path = "/study";

export const metadata = pageMetadata({ title, description, path });

export default function StudyIndexPage() {
  return (
    <div>
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({ name: title, description, path }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Study paths", path },
          ]),
          itemListNode({
            name: title,
            path,
            items: paths.map((id) => ({
              name: pathHeadlines[id],
              path: studyPathHref(id),
            })),
          }),
        ])}
      />
      <header className="page-intro">
        <h1 className="page-title">Study paths</h1>
        <p>
          Choose a starting point. You can move between paths and pick up where you left off on this
          device. If you already know what to work on,{" "}
          <Link href="/lessons" className="link">
            browse by subject
          </Link>
          .
        </p>
      </header>
      <section aria-label="Choose a path">
        <h2 className="sr-only">The three paths</h2>
        <StudyPaths />
      </section>
      <div className="study-guide">
        <section>
          <h2 className="section-heading">Where should I start?</h2>
          <p>
            Try 13 questions without opening your notes. Skip unfamiliar ones. Your results will
            point you to a short list of lessons.
          </p>
          <Link href="/diagnostic" className="more">
            Take the diagnostic <ArrowRight size={16} />
          </Link>
        </section>
        <section>
          <h2 className="section-heading">How should I study?</h2>
          <p>
            Cover the next line of an example and predict it. Solve a problem on your own, then come
            back a few days later and try it mixed with other topics.
          </p>
          <Link href="/practice/review" className="more">
            Start a mixed set <ArrowRight size={16} />
          </Link>
          <Link href="/how-to-study-for-usnco" className="more">
            See the 8-week USNCO study plan <ArrowRight size={16} />
          </Link>
        </section>
        <section>
          <h2 className="section-heading">Is the Local path enough?</h2>
          <p>
            Some National path lessons are tested on both exams. Include kinetics, equilibrium and
            acids in your review, then use a full ACS paper to find gaps.
          </p>
          <Link href="/resources#past-exams" className="more">
            Find a past paper <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
