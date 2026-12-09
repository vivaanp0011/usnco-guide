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
    <article className="space-y-12">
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

      <header className="border-b border-border pb-8">
        <nav aria-label="Breadcrumb" className="text-ui-meta text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="link">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>{usnco2027Title}</li>
          </ol>
        </nav>

        <h1 className="page-title mt-4">USNCO 2027 dates and format</h1>
        <p className="mt-4 text-prose text-muted-foreground">
          A summary of the 2027 U.S. National Chemistry Olympiad schedule and format from the
          American Chemical Society. Independent study material—confirm dates with your local
          section coordinator.
        </p>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          Last verified {resourcesLastVerified} (ET)
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="section-heading">Key dates</h2>
        <dl className="grid gap-6 border-y border-border py-5 sm:grid-cols-2">
          <div>
            <dt className="text-ui-meta text-muted-foreground">Local Exam window</dt>
            <dd className="mt-1 font-mono text-base font-medium tabular-nums text-foreground">
              February 27 – March 2, 2027
            </dd>
          </div>
          <div>
            <dt className="text-ui-meta text-muted-foreground">National Exam</dt>
            <dd className="mt-1 font-mono text-base font-medium tabular-nums text-foreground">
              April 16 – 18, 2027
            </dd>
          </div>
        </dl>
        <p className="text-ui text-muted-foreground">{examCycle2027.scheduleNote}</p>
        <p className="text-ui text-muted-foreground">
          Your ACS local section sets the registration deadline and the exact session inside the
          Local Exam window. Ask that coordinator early if you need an accommodation. This page does
          not list a national accommodation cutoff.
        </p>
        <p className="text-ui text-muted-foreground">
          This guide practices Local-style multiple choice and selected National theory topics. It
          does not yet include Part II written sets, Part III lab practicals, or a full timed mock.{" "}
          <Link href="/about" className="link">
            What is and is not covered
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="section-heading">How the 2027 exams are given</h2>
        <blockquote className="border-y border-border py-4 text-prose text-foreground">
          <p>{examCycle2027.formatChange}</p>
        </blockquote>
        <p className="text-ui text-muted-foreground">{examCycle2027.localDelivery}</p>
        <p className="text-ui text-muted-foreground">
          You do not take these exams at home. Proctoring is in person. Register through your ACS
          local section coordinator, who runs the Local Exam and nominates students for the National
          Exam.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="section-heading">Exam format</h2>
        <p className="text-ui">
          <span className="font-medium text-foreground">{nationalExamFormat.local.name}:</span>{" "}
          {nationalExamFormat.local.format} · {nationalExamFormat.local.time}.
        </p>
        <h3 className="subheading pt-2">National Exam</h3>
        <div className="overflow-x-auto border-y border-border">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-3 pr-4 font-medium">Part</th>
                <th className="py-3 pr-4 font-medium">Format</th>
                <th className="py-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {nationalExamFormat.parts.map((part) => (
                <tr key={part.name}>
                  <td className="py-3 pr-4 font-medium text-foreground">{part.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{part.format}</td>
                  <td className="py-3 font-mono tabular-nums text-foreground">{part.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="section-heading">Common questions</h2>
        <dl className="mt-5 divide-y divide-border border-y border-border">
          {usnco2027Faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <dt className="text-ui font-medium text-foreground">{faq.question}</dt>
              <dd className="mt-2 text-ui text-muted-foreground">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="section-heading">Where to study</h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-ui">
          <li>
            <Link href="/study/local" className="link">
              Local Exam path
            </Link>
          </li>
          <li>
            <Link href="/diagnostic" className="link">
              13-question diagnostic
            </Link>
          </li>
          <li>
            <Link href="/practice" className="link">
              Practice archive
            </Link>
          </li>
          <li>
            <Link href="/resources" className="link">
              Textbooks &amp; official links
            </Link>
          </li>
        </ul>
      </section>

      <section className="border-t border-border pt-8">
        <h2 className="section-heading">ACS sources</h2>
        <ul className="mt-4 space-y-3">
          {officialLinks.map((link) => (
            <li key={link.href} className="text-ui">
              <a
                href={link.href}
                className="link font-medium"
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.title}
              </a>
              <p className="text-ui-meta text-muted-foreground">{link.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
