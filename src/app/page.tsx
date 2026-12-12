import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Table2, FlaskConical, ListChecks, ScrollText, Timer } from "lucide-react";
import { getPublishedLessons } from "../../content/curriculum";
import { practiceTopicSummaries } from "@/lib/practice-bank";
import { StudyPaths } from "@/components/StudyPaths";
import { HomeContinue } from "./HomeContinue";
import { LocalExamCountdown } from "./LocalExamCountdown";
import { JsonLd } from "@/components/JsonLd";
import {
  defaultDescription,
  defaultTitle,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
  websiteNode,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absolute: true,
});

const { total, topics } = practiceTopicSummaries();

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          websiteNode(defaultDescription),
          learningResourceNode({ name: "USNCO Guide", description: defaultDescription, path: "/" }),
        ])}
      />
      <section className="home-intro">
        <div className="site-width hero-layout">
          <div className="hero-copy">
            <LocalExamCountdown />
            <h1>
              USNCO <em>Guide</em>
            </h1>
            <p className="hero-blurb">
              A free study guide for the U.S. National Chemistry Olympiad, with step-by-step
              lessons, interactive models, and worked solutions.
            </p>
            <HomeContinue />
          </div>
          <div className="hero-art">
            <Image
              src="/chemistry.webp"
              width={1170}
              height={780}
              sizes="(max-width: 400px) 80vw, (max-width: 700px) 320px, (max-width: 1300px) 44vw, 560px"
              alt=""
              priority
            />
          </div>
        </div>
      </section>

      <div className="site-width home-body">
        <section aria-labelledby="paths">
          <div className="home-heading">
            <h2 id="paths">Study paths</h2>
            <Link href="/lessons" className="more">
              All {getPublishedLessons().length} lessons <ArrowRight size={16} />
            </Link>
          </div>
          <StudyPaths />
        </section>

        <section className="practice-quick" aria-labelledby="practice">
          <div className="home-heading">
            <h2 id="practice">Practice by topic</h2>
            <Link href="/practice" className="more">
              All {total} problems <ArrowRight size={16} />
            </Link>
          </div>
          <div className="quick-grid">
            <ul className="topic-list">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <Link href={"/practice/" + topic.id}>
                    {topic.shortLabel} <span>{topic.count}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/quiz/equilibrium">
                  Equilibrium quiz <Timer size={16} />
                </Link>
              </li>
            </ul>
            <aside className="mixed-promo">
              <ListChecks size={26} className="text-primary" />
              <h3>Five-minute review</h3>
              <p>
                Try five questions from different topics. Missed problems come back for another
                attempt.
              </p>
              <Link href="/practice/review" className="more">
                Start a mixed set <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </section>
        <section>
          <div className="home-heading">
            <h2>Study tools</h2>
          </div>
          <div className="tool-list">
            <Link href="/lessons/acid-base-titrations#model">
              <FlaskConical /> Explore a titration curve <ArrowRight />
            </Link>
            <Link href="/resources#past-exams">
              <ScrollText /> Work through past exams <ArrowRight />
            </Link>
            <Link href="/reference">
              <Table2 /> Periodic table and formulas <ArrowRight />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
