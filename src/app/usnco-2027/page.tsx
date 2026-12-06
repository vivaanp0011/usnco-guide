import Link from "next/link";
import {
  examCycle2027,
  nationalExamFormat,
  officialLinks,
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
    <article>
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
      <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="link">
              Home
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>{usnco2027Title}</li>
        </ol>
      </nav>

      <h1 className="page-title mt-3">USNCO 2027 dates and format</h1>
      <p className="mt-3 text-prose text-muted-foreground">
        This page summarizes the 2027 U.S. National Chemistry Olympiad schedule and format from the
        American Chemical Society. It is independent study material, not an official ACS page. Confirm
        the current dates with your local section coordinator. ACS says the schedule can change.
      </p>
      <p className="mt-2 text-ui-meta text-muted-foreground">
        Last verified: {resourcesLastVerified} (Eastern Time).
      </p>

      <section className="mt-10">
        <h2 className="section-heading">Dates</h2>
        <ul className="mt-3 space-y-2 text-ui">
          <li>Local Exam window: February 27 to March 2, 2027.</li>
          <li>National Exam: April 16 to 18, 2027.</li>
        </ul>
        <p className="mt-3 text-ui text-muted-foreground">{examCycle2027.scheduleNote}</p>
        <p className="mt-2 text-ui text-muted-foreground">
          Your coordinator sets the Local Exam session inside the national window.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">How the 2027 exams are given</h2>
        <blockquote className="mt-3 border-l-2 border-foreground/40 pl-4 text-ui text-foreground">
          <p>{examCycle2027.formatChange}</p>
        </blockquote>
        <p className="mt-3 text-ui text-muted-foreground">{examCycle2027.localDelivery}</p>
        <p className="mt-3 text-ui text-muted-foreground">
          You do not take these exams at home. Proctoring is in person. Register through your ACS
          local section coordinator. The coordinator runs the Local Exam and nominates students for
          the National Exam.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Exam format</h2>
        <p className="mt-2 text-ui text-muted-foreground">
          Question counts and times below are what ACS lists on its exam information page.
        </p>
        <p className="mt-3 text-ui">
          <span className="font-medium">{nationalExamFormat.local.name}.</span>{" "}
          {nationalExamFormat.local.format}; {nationalExamFormat.local.time}.
        </p>
        <h3 className="subheading mt-6">National Exam</h3>
        <table className="mt-3 w-full border-collapse text-ui">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="py-2 pr-4 font-medium">Part</th>
              <th className="py-2 pr-4 font-medium">Format</th>
              <th className="py-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {nationalExamFormat.parts.map((part) => (
              <tr key={part.name} className="border-b border-border">
                <td className="py-2 pr-4">{part.name}</td>
                <td className="py-2 pr-4">{part.format}</td>
                <td className="py-2">{part.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Common questions</h2>
        <div className="mt-4 space-y-6">
          {usnco2027Faqs.map((faq) => (
            <section key={faq.question}>
              <h3 className="text-ui font-semibold text-foreground">{faq.question}</h3>
              <p className="mt-2 text-ui text-muted-foreground">{faq.answer}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Where to study</h2>
        <p className="mt-2 text-ui text-muted-foreground">
          This guide has a Local Exam study path, a 13-question diagnostic, and original practice
          problems. It is not affiliated with ACS.
        </p>
        <ul className="mt-3 space-y-2 text-ui">
          <li>
            <Link href="/study/local" className="link">
              Local Exam study path
            </Link>
          </li>
          <li>
            <Link href="/diagnostic" className="link">
              13-question diagnostic
            </Link>
          </li>
          <li>
            <Link href="/practice" className="link">
              Practice problems
            </Link>
          </li>
          <li>
            <Link href="/resources" className="link">
              Textbooks, past-exam notes, and official links
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">ACS sources</h2>
        <ul className="mt-3 space-y-3">
          {officialLinks.map((link) => (
            <li key={link.href} className="text-ui">
              <a href={link.href} className="link font-medium" rel="noopener noreferrer" target="_blank">
                {link.title}
              </a>
              <p className="text-muted-foreground">{link.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-ui-meta text-muted-foreground">
          Sources checked {resourcesLastVerified}:{" "}
          <a href={examCycle2027.programHref} className="link" target="_blank" rel="noopener noreferrer">
            ACS U.S. National Chemistry Olympiad
          </a>{" "}
          and{" "}
          <a href={examCycle2027.examInfoHref} className="link" target="_blank" rel="noopener noreferrer">
            ACS exam information
          </a>
          .
        </p>
      </section>
    </article>
  );
}
