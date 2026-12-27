import Link from "next/link";
import { getPublishedLessons } from "../../../content/curriculum";
import { practiceProblems } from "@/lib/practice-bank";
import { modelNames } from "../../../content/learning";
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
    <article className="info-page">
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <header className="page-intro">
        <h1 className="page-title">About USNCO Guide</h1>
        <p>
          A free, open-source study guide for the U.S. National Chemistry Olympiad, maintained by{" "}
          <a href={site.authorUrl} className="link">
            {site.author}
          </a>
          . This project is independent of the American Chemical Society.
        </p>
      </header>
      <section>
        <h2 className="section-heading">What you can practice</h2>
        <p>
          Start with a{" "}
          <Link className="link" href="/diagnostic">
            short diagnostic
          </Link>{" "}
          or choose from {getPublishedLessons().length} lessons by subject. Each lesson includes
          worked examples, questions to try on your own, and links to specific problems in released
          ACS papers.
        </p>
        <p>
          Use the {Object.keys(modelNames).length}{" "}
          <Link className="link" href="/resources#models">
            interactive models
          </Link>{" "}
          to test predictions, then choose from {practiceProblems.length} original problems or try a{" "}
          <Link className="link" href="/practice/exam">
            past exam
          </Link>{" "}
          with a timer.
        </p>
      </section>
      <section>
        <h2 className="section-heading">How far the guide goes</h2>
        <p>
          The three paths are a suggested study order. Topics overlap between exams, and the guide
          covers a selection of the syllabus. To prepare for National Part II, practice writing full
          solutions and check your reasoning against ACS examples. Part III requires supervised
          laboratory experience.
        </p>
        <p>
          Use the{" "}
          <Link className="link" href="/usnco-2027">
            exam topic map
          </Link>{" "}
          to check your coverage. Rely on ACS and your local section for competition rules, dates
          and official scores.
        </p>
      </section>
      <section>
        <h2 className="section-heading">How grading and progress work</h2>
        <p>
          Numeric questions accept scientific notation and allow for rounding. A formatting error
          doesn’t count as an attempt. Opening a hint or a solution before a correct answer counts
          as help. You can return later and solve the problem independently.
        </p>
        <p>
          Answers, bookmarks and lesson progress are stored in your browser. There is no sign-in or
          automatic sync between devices. You can{" "}
          <Link className="link" href="/progress#backup">
            export, restore or clear
          </Link>{" "}
          your study record. The site uses Vercel Web Analytics to measure traffic.
        </p>
      </section>
      <section>
        <h2 className="section-heading">Corrections and contributions</h2>
        <p>
          The materials include AI-assisted writing. The molecule images are rendered from
          standard bond lengths and angles, and the orbitals from hydrogen wavefunctions. Automated checks cover answer
          formats, selected calculations and lesson links. The full guide has yet to receive an
          independent chemistry review. When a result seems off, check the stated assumptions and
          compare the reasoning with a textbook or the linked ACS key.
        </p>
        <p>
          To suggest a correction, include the lesson title or problem ID and the step where your
          reasoning differs. Keep personal information out of public issues.
        </p>
        <div className="flex flex-wrap gap-5 mt-5">
          <a className="action main" href={site.githubUrl + "/issues/new"}>
            Report a mistake
          </a>
          <a className="action" href={site.githubUrl}>
            View source on GitHub
          </a>
        </div>
      </section>
    </article>
  );
}
