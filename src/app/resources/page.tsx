import Link from "next/link";
import {
  examCycle2027,
  learningLinks,
  nationalExamFormat,
  officialLinks,
  resourcesLastVerified,
} from "../../../content/resources";
import { site } from "../../../content/site";
import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";

const title = "2027 exam dates and format";
const description =
  "2027 USNCO Local Exam (February 27 to March 2) and National Exam (April 16 to 18): secure online testing with in-person proctoring, plus study references.";
const path = "/resources";

export const metadata = pageMetadata({ title, description, path });

export default function ResourcesPage() {
  return (
    <div className="max-w-4xl space-y-14">
      <JsonLd data={pageLearningResource({ name: title, description, path })} />

      <header className="border-b border-border pb-8">
        <h1 className="page-title">Exam info &amp; references</h1>
        <p className="mt-4 max-w-2xl text-prose text-muted-foreground">
          Official U.S. National Chemistry Olympiad links, format breakdown, and trusted textbooks.
          Always confirm exact session dates with your local ACS section.
        </p>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          Last verified {resourcesLastVerified} (ET) · Maintained by {site.author} ·{" "}
          <Link href="/usnco-2027" className="link font-sans">
            2027 dates &amp; FAQ
          </Link>
        </p>
      </header>

      <section className="space-y-5 border-b border-border pb-12">
        <h2 className="section-heading">2027 exams are online, proctored in person</h2>
        <blockquote className="border-y border-border py-4 text-prose text-foreground">
          <p>{examCycle2027.formatChange}</p>
        </blockquote>
        <p className="text-ui-meta text-muted-foreground">
          American Chemical Society,{" "}
          <a
            href={examCycle2027.examInfoHref}
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Exam information
          </a>
          , checked {resourcesLastVerified}.
        </p>
        <dl className="grid gap-6 pt-2 sm:grid-cols-2">
          <div>
            <dt className="text-ui-meta text-muted-foreground">Local Exam window</dt>
            <dd className="mt-1 font-mono text-base font-medium tabular-nums text-foreground">
              {examCycle2027.localWindow}
            </dd>
          </div>
          <div>
            <dt className="text-ui-meta text-muted-foreground">National Exam window</dt>
            <dd className="mt-1 font-mono text-base font-medium tabular-nums text-foreground">
              {examCycle2027.nationalWindow}
            </dd>
          </div>
        </dl>
        <p className="text-ui text-muted-foreground">{examCycle2027.localDelivery}</p>
        <p className="text-ui text-muted-foreground">{examCycle2027.scheduleNote}</p>
        <p className="text-ui-meta text-muted-foreground">
          Source:{" "}
          <a
            href={examCycle2027.programHref}
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            ACS U.S. National Chemistry Olympiad
          </a>{" "}
          (“2026–2027 Important Dates,” checked {resourcesLastVerified}).
        </p>
      </section>

      <section className="space-y-5 border-b border-border pb-12">
        <h2 className="section-heading">Exam format</h2>
        <p className="text-ui text-muted-foreground">
          Question counts and durations listed by ACS. Your local section coordinator administers
          the Local Exam and nominates students to the National Exam.
        </p>
        <p className="text-ui text-foreground">
          <span className="font-medium">{nationalExamFormat.local.name}:</span>{" "}
          {nationalExamFormat.local.format} · {nationalExamFormat.local.time}.
        </p>

        <h3 className="subheading pt-2">National Exam parts</h3>
        <div className="overflow-x-auto border-y border-border">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-3 pr-4 font-medium text-foreground">Part</th>
                <th className="py-3 pr-4 font-medium text-foreground">Format</th>
                <th className="py-3 font-medium text-foreground">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {nationalExamFormat.parts.map((p) => (
                <tr key={p.name}>
                  <td className="py-3 pr-4 font-medium text-foreground">{p.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{p.format}</td>
                  <td className="py-3 font-mono tabular-nums text-foreground">{p.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc space-y-1.5 pl-5 text-ui text-muted-foreground">
          {nationalExamFormat.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>

      <section className="grid gap-12 border-b border-border pb-12 md:grid-cols-2">
        <div>
          <h2 className="section-heading">Official ACS links</h2>
          <ul className="mt-5 divide-y divide-border border-t border-border">
            {officialLinks.map((link) => (
              <li key={link.href} className="py-3.5 text-ui">
                <a
                  href={link.href}
                  className="link font-medium"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.title}
                </a>
                <p className="mt-1 text-ui-meta text-muted-foreground">{link.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="section-heading">Textbooks &amp; references</h2>
          <ul className="mt-5 divide-y divide-border border-t border-border">
            {learningLinks.map((link) => (
              <li key={link.href} className="py-3.5 text-ui">
                <a
                  href={link.href}
                  className="link font-medium"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.title}
                </a>
                <p className="mt-1 text-ui-meta text-muted-foreground">{link.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-4 border-b border-border pb-12">
        <h2 className="section-heading">Past exams</h2>
        <p className="text-ui text-muted-foreground">
          ACS releases past National Exams under embargo dates printed on each exam. Do not use a
          recent exam for practice until ACS permits it. Request official PDFs from your{" "}
          <a
            href="https://www.acs.org/education/olympiad.html"
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            ACS local section
          </a>{" "}
          coordinator rather than unofficial copies when possible.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="section-heading">How content is checked</h2>
        <p className="text-ui text-muted-foreground">
          Lessons and original problems are written and maintained by {site.author}. Automated
          checks validate lesson links, problem IDs, numeric grading tolerances, and math rendering
          before publication. Full independent re-solving of all 180 practice problems is still in
          progress (tracked in{" "}
          <a
            href={`${site.githubUrl}/blob/main/content/CONTENT_REVIEW.md`}
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            CONTENT_REVIEW.md
          </a>
          ; last substantive update {resourcesLastVerified}).
        </p>
        <p className="text-ui text-muted-foreground">
          Spot a typo, wrong sign, or unclear derivation? Use{" "}
          <a
            href={`${site.githubUrl}/issues/new?title=${encodeURIComponent("Content mistake: ")}`}
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Report a mistake on GitHub
          </a>{" "}
          or click the Report a mistake link on any lesson or problem.
        </p>
      </section>
    </div>
  );
}