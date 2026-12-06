import {
  learningLinks,
  nationalExamFormat,
  officialLinks,
  resourcesLastVerified,
} from "../../../content/resources";
import { site } from "../../../content/site";

export const metadata = { title: "Resources" };

export default function ResourcesPage() {
  return (
    <div>
      <h1 className="page-title">Resources</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last verified: {resourcesLastVerified} (Eastern Time). Confirm dates and rules on ACS each
        season. Maintained by {site.author}.{" "}
        <a href={site.githubUrl} className="link">
          Corrections belong in {site.githubRepo}
        </a>
        .
      </p>

      <section className="mt-8">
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
        <h2 className="section-heading">National Exam format (summary)</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Summarized from ACS-distributed National Exam materials for recent cycles. Your local
          section coordinator administers the Local Section Exam and nominates students to the
          National Exam.
        </p>
        <table className="mt-4 w-full border-collapse text-sm">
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