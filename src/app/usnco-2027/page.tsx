import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { paperSections } from "@/lib/paper-practice";
import {
  examCycle2027,
  nationalExamFormat,
  resourcesLastVerified,
} from "../../../content/resources";
import {
  usnco2027Description,
  usnco2027Faqs,
  usnco2027Path,
  usnco2027Title,
} from "../../../content/usnco-2027";
import { JsonLd } from "@/components/JsonLd";
import { authorPerson, absoluteUrl, breadcrumbList, jsonLdGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: usnco2027Title,
  description: usnco2027Description,
  path: usnco2027Path,
});

export default function Usnco2027Page() {
  return (
    <article className="info-page">
      <JsonLd
        data={jsonLdGraph([
          {
            "@type": "FAQPage",
            name: usnco2027Title,
            description: usnco2027Description,
            url: absoluteUrl(usnco2027Path),
            inLanguage: "en",
            isAccessibleForFree: true,
            author: authorPerson,
            mainEntity: usnco2027Faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: usnco2027Title, path: usnco2027Path },
          ]),
        ])}
      />

      <header className="page-intro">
        <h1 className="page-title">USNCO 2027 dates and registration</h1>
        <p>
          Both exams use a secure online platform with in-person proctoring. Your ACS local section
          will confirm the exact session and location.
        </p>
      </header>
      <dl className="date-cards">
        <div data-path="foundations">
          <dt>Local Exam window</dt>
          <dd>{examCycle2027.localWindow}</dd>
        </div>
        <div data-path="local">
          <dt>National Exam window</dt>
          <dd>{examCycle2027.nationalWindow}</dd>
        </div>
      </dl>
      <p className="text-ui-meta text-muted-foreground mt-3">
        Checked against the{" "}
        <a className="link" href={examCycle2027.programHref}>
          ACS schedule
        </a>{" "}
        on {resourcesLastVerified}. Dates may change.
      </p>
      <section>
        <h2 className="section-heading">How to register</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            Read the{" "}
            <a className="link" href={examCycle2027.eligibility}>
              current eligibility rules
            </a>{" "}
            with a parent or guardian.
          </li>
          <li>
            Ask your{" "}
            <a className="link" href={examCycle2027.coordinator}>
              local coordinator
            </a>{" "}
            about deadlines, the test site, equipment and any accommodations you need.
          </li>
          <li>
            Have a parent or guardian register you through the ACS platform. Follow your section’s
            instructions for the exam session.
          </li>
        </ol>
        <a
          className="action main mt-5"
          href={examCycle2027.register}
          target="_blank"
          rel="noreferrer"
        >
          ACS registration platform <ArrowUpRight size={16} />
        </a>
      </section>
      <section>
        <h2 className="section-heading">Exam format</h2>
        <p>
          On average, you have 110 seconds per Local question and 90 seconds per National Part I
          question. Try a{" "}
          <Link href="/practice/exam" className="link">
            timed past paper
          </Link>{" "}
          to see where you spend the most time.
        </p>
        <div className="scroll-table">
          <table>
            <thead>
              <tr>
                <th>Exam</th>
                <th>Format</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {nationalExamFormat.map(([name, format, minutes]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{format}</td>
                  <td className="whitespace-nowrap">{minutes} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ui-meta">
          See{" "}
          <a className="link" href={examCycle2027.examInfoHref}>
            ACS exam information
          </a>{" "}
          for details on timing, topics and nominations.
        </p>
      </section>
      <section>
        <h2 className="section-heading">Multiple-choice topic map</h2>
        <p>
          Use your question number from either multiple-choice exam to find a related practice set.
          The guide groups acid–base and solubility questions in a separate set under equilibrium.
        </p>
        <div className="topic-map">
          {paperSections.map(([id, title], i) => (
            <Link href={"/practice/" + id} key={id}>
              <span>
                {i * 6 + 1}–{i * 6 + 6}
              </span>
              {title}
              <ArrowRight size={15} />
            </Link>
          ))}
        </div>
        <Link href="/practice/acids" className="more">
          Acids and solubility practice <ArrowRight size={16} />
        </Link>
      </section>
      <section>
        <h2 className="section-heading">Common questions</h2>
        <div className="faq">
          {usnco2027Faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link className="action main" href="/study/local">
          Local Exam path <ArrowRight size={16} />
        </Link>
        <Link className="action" href="/how-to-study-for-usnco">
          8-week Local Exam plan
        </Link>
        <Link className="action" href="/resources#past-exams">
          Past papers
        </Link>
        <Link className="more" href="/diagnostic">
          Take the diagnostic <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
