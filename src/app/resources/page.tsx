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
    <div>
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <h1 className="page-title">Exam info &amp; references</h1>
      <p className="mt-3 max-w-2xl text-prose text-muted-foreground">
        Official U.S. National Chemistry Olympiad links, a concise format summary, and trusted
        textbooks for extra reading. Always confirm dates with your local ACS section.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Page last checked {resourcesLastVerified} (Eastern Time). Updates by {site.author}. See{" "}
        <Link href="/usnco-2027" className="link">
          2027 exam dates &amp; online format
        </Link>
        .
      </p>

      <section className="mt-8 rounded-md border border-border bg-card px-4 py-4">
        <h2 className="section-heading">2027 exams are online, in person</h2>
        <blockquote className="mt-3 border-l-2 border-foreground/40 pl-4 text-sm text-foreground">
          <p>{examCycle2027.formatChange}</p>
        </blockquote>
        <p className="mt-2 text-xs text-muted-foreground">
          American Chemical Society,{" "}
          <a href={examCycle2027.examInfoHref} className="link" target="_blank" rel="noopener noreferrer">
            Exam information
          </a>
          , checked {resourcesLastVerified}.
        </p>
        <ul className="mt-4 space-y-1 text-sm">
          <li>Local Exam window: {examCycle2027.localWindow}</li>
          <li>National Exam: {examCycle2027.nationalWindow}</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">{examCycle2027.localDelivery}</p>
        <p className="mt-2 text-sm text-muted-foreground">{examCycle2027.scheduleNote}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Dates and Local Exam delivery:{" "}
          <a href={examCycle2027.programHref} className="link" target="_blank" rel="noopener noreferrer">
            ACS U.S. National Chemistry Olympiad
          </a>
          , “2026–2027 Important Dates,” checked {resourcesLastVerified}. Confirm the window with your
          local section coordinator. Your coordinator sets the session inside that window.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Official ACS links</h2>
        <ul className="mt-3 space-y-3">
          {officialLinks.map((link) => (
            <li key={link.href} className="text-sm">
              <a href={link.href} className="link font-medium" rel="noopener noreferrer" target="_blank">
                {link.title}
              </a>
              <p className="text-muted-foreground">{link.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Exam format (summary)</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Question counts and times below are what ACS lists on its exam information page. For 2027,
          administration is the secure online platform above, not a handwritten answer booklet. Your
          local section coordinator runs the Local Exam and nominates students to the National Exam.
        </p>
        <p className="mt-3 text-sm">
          <span className="font-medium">{nationalExamFormat.local.name}.</span>{" "}
          {nationalExamFormat.local.format}; {nationalExamFormat.local.time}. Covers broad chemistry topics.
        </p>
        <h3 className="subheading mt-6">National Exam</h3>
        <table className="mt-3 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="py-2 pr-4 font-medium">Part</th>
              <th className="py-2 pr-4 font-medium">Format</th>
              <th className="py-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {nationalExamFormat.parts.map((p) => (
              <tr key={p.name} className="border-b border-border">
                <td className="py-2 pr-4">{p.name}</td>
                <td className="py-2 pr-4">{p.format}</td>
                <td className="py-2">{p.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-4 list-disc space-y-1 pl-6 text-ui text-muted-foreground">
          {nationalExamFormat.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">
          Sources: {nationalExamFormat.sources.join("; ")}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Past exams</h2>
        <p className="mt-2 text-ui text-muted-foreground">
          ACS releases past National Exams under embargo dates printed on each exam. Do not use a
          recent exam for practice until ACS permits it. Request official PDFs from your{" "}
          <a href="https://www.acs.org/education/olympiad.html" className="link" target="_blank" rel="noopener noreferrer">
            ACS local section
          </a>{" "}
          coordinator rather than unofficial copies when possible.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="section-heading">Textbooks and further reading</h2>
        <ul className="mt-3 space-y-3">
          {learningLinks.map((link) => (
            <li key={link.href} className="text-sm">
              <a href={link.href} className="link font-medium" rel="noopener noreferrer" target="_blank">
                {link.title}
              </a>
              <p className="text-muted-foreground">{link.description}</p>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}