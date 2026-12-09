import Link from "next/link";
import { site } from "../../../content/site";
import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";

const title = "About this guide";
const description =
  "What the USNCO Guide covers, what it does not, and how answers are checked. Independent of the American Chemical Society.";
const path = "/about";

export const metadata = pageMetadata({ title, description, path });

export default function AboutPage() {
  return (
    <article className="max-w-3xl space-y-10">
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <header className="border-b border-border pb-8">
        <h1 className="page-title">About this guide</h1>
        <p className="mt-4 text-prose text-muted-foreground">
          A free, open-source starting point for the U.S. National Chemistry Olympiad, written by{" "}
          {site.author}. No account. Not affiliated with or endorsed by the American Chemical
          Society.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="section-heading">What it is for</h2>
        <p className="text-prose text-muted-foreground">
          Lessons, worked examples, and original practice with hints. The 13-question diagnostic
          suggests a place to start. Progress stays in this browser.
        </p>
        <p className="text-prose text-muted-foreground">
          The Local Exam path is the strongest fit: subject reviews and multiple-choice practice
          for the 60-question, 110-minute Local Exam (February 27 – March 2, 2027).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="section-heading">What it does not cover yet</h2>
        <ul className="list-disc space-y-2 pl-5 text-prose text-muted-foreground">
          <li>
            National Exam Part II (written, multi-part questions) and Part III (lab practicals).
            The National path is theory and multiple choice, not a full National course.
          </li>
          <li>A timed 60-question mock of either exam.</li>
          <li>
            Several syllabus topics that still have no lesson, including colligative properties,
            spectroscopy, molecular orbital theory, and coordination chemistry.
          </li>
          <li>Diagrams on most lessons. Equations and tables carry the explanations for now.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="section-heading">How answers are checked</h2>
        <p className="text-prose text-muted-foreground">
          Problems are original and author-checked. A full independent re-solve of every numeric
          answer is still in progress, so a wrong key is possible. If something looks off,{" "}
          <a
            href={`${site.githubUrl}/issues/new?title=${encodeURIComponent("Content feedback: ")}`}
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            report it on GitHub
          </a>
          . The source is public, so you can check the work yourself.
        </p>
        <p className="text-ui-meta text-muted-foreground">
          Exam dates and format notes were last checked against ACS pages on December 6, 2026
          (Eastern Time). Confirm your section’s session with your local coordinator.
        </p>
      </section>

      <section className="flex flex-wrap gap-x-5 gap-y-2 text-ui">
        <Link href="/diagnostic" className="link">
          Take the diagnostic
        </Link>
        <Link href="/study/local" className="link">
          Local Exam path
        </Link>
        <Link href="/usnco-2027" className="link">
          2027 dates
        </Link>
        <a href={site.githubUrl} className="link" target="_blank" rel="noopener noreferrer">
          Source on GitHub
        </a>
      </section>
    </article>
  );
}
