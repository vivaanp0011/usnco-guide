import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, SlidersHorizontal } from "lucide-react";
import { examCycle2027 as acs, learningLinks } from "../../../content/resources";
import { papers, paperUrl, type Paper } from "../../../content/exam-practice";
import { modelNames } from "../../../content/learning";
import { studySequence } from "@/lib/study-paths";
import { minutesFor } from "@/lib/paper-practice";
import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";

const title = "USNCO past exams and study resources";
const description =
  "Practice with released ACS papers, use a timed answer sheet, try interactive chemistry models and find textbooks and reference data.";
const path = "/resources";
export const metadata = pageMetadata({ title, description, path });
const referenceLinks = [
  ["Exam reference page", acs.reference],
  ["Accessible periodic table", acs.periodic],
  ["Rules and eligibility", acs.eligibility],
  ["Local coordinator lookup", acs.coordinator],
];

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <header className="page-intro">
        <h1 className="page-title">Study resources</h1>
        <p>
          Use a past paper to find a gap, then try a model or work through a chapter before you
          return to the question.
        </p>
      </header>
      <div className="resource-layout">
        <div className="chapter-list">
          <section id="past-exams">
            <div className="group-heading">
              <h2 className="section-heading">Past exams</h2>
              <a className="more" target="_blank" rel="noreferrer" href={acs.archive}>
                Full ACS archive <ArrowUpRight size={15} />
              </a>
            </div>
            <p className="text-muted-foreground mb-5">
              The American Chemical Society hosts the papers and keys. For multiple choice, open an
              answer sheet to track time, flag guesses and score by subject.
            </p>
            <ul className="past-papers">
              {(Object.keys(papers) as Paper[]).map((id) => (
                <li key={id}>
                  <div>
                    <h3>
                      <FileText size={18} />
                      {papers[id].label}
                    </h3>
                    <p>
                      {id === "written"
                        ? "8 written questions · 105 min"
                        : "60 questions · " + minutesFor(id) + " min"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <a href={paperUrl(id)} target="_blank" rel="noreferrer" className="more">
                      Paper <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={paperUrl(id, papers[id].key)}
                      target="_blank"
                      rel="noreferrer"
                      className="more"
                    >
                      {id === "written" ? "Solutions" : "Key"} <ArrowUpRight size={14} />
                    </a>
                    {id !== "written" && (
                      <Link href={"/practice/exam?paper=" + id} className="action">
                        Answer sheet <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-2xl text-ui text-muted-foreground">
              For Part II, give yourself about 13 minutes per problem. Write down the assumptions
              behind each equation and compare your intermediate steps with the official solutions.
              For a guided start,{" "}
              <Link href="/practice/written" className="link">
                try written practice with partial credit
              </Link>
              . To spread papers over the weeks before the Local Exam,{" "}
              <Link href="/how-to-study-for-usnco" className="link">
                follow a week-by-week plan
              </Link>
              .
            </p>
          </section>
          <section id="models">
            <h2 className="section-heading">Interactive models</h2>
            <p className="text-muted-foreground my-4">
              Predict what will change before moving a slider. If the result surprises you, read the
              example next to the model.
            </p>
            <div className="model-directory">
              {studySequence
                .filter((l) => modelNames[l.slug])
                .map((l) => (
                  <Link key={l.slug} data-path={l.path} href={"/lessons/" + l.slug + "#model"}>
                    <SlidersHorizontal size={16} />
                    {modelNames[l.slug]}
                    <ArrowRight size={16} />
                  </Link>
                ))}
            </div>
          </section>
          <section id="references">
            <h2 className="section-heading">Textbooks and references</h2>
            <ul className="reference-list">
              {learningLinks.map((link) => (
                <li key={link.href}>
                  <a className="more" href={link.href} target="_blank" rel="noreferrer">
                    {link.title} <ArrowUpRight size={15} />
                  </a>
                  <p>{link.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="resource-aside">
          <nav aria-label="Chemistry reference">
            <h2 className="nav-label">Chemistry reference</h2>
            <Link href="/reference">
              Periodic table <ArrowRight size={16} />
            </Link>
            <Link href="/reference#formula">
              Molar mass calculator <ArrowRight size={16} />
            </Link>
            <Link href="/reference#constants">
              Constants and equations <ArrowRight size={16} />
            </Link>
          </nav>
          <div className="study-next">
            <h2 className="section-heading">2027 exams</h2>
            <p>
              <strong>Local</strong>
              <br />
              {acs.localWindow}
            </p>
            <p>
              <strong>National</strong>
              <br />
              {acs.nationalWindow}
            </p>
            <Link className="more" href="/usnco-2027">
              Registration and format <ArrowRight size={15} />
            </Link>
          </div>
          <nav aria-label="ACS references">
            <h2 className="nav-label">Official ACS resources</h2>
            {referenceLinks.map(([label, href]) => (
              <a href={href} key={href} target="_blank" rel="noreferrer">
                {label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
