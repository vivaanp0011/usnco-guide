import {
  learningLinks,
  nationalExamFormat,
  officialLinks,
  resourcesLastVerified,
} from "../../../content/resources";

export const metadata = { title: "Competition information" };

export default function ResourcesPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900">Competition information and resources</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Last verified: {resourcesLastVerified} (Eastern Time). Confirm dates and rules on ACS each
        season.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Official ACS links</h2>
        <ul className="mt-3 space-y-3">
          {officialLinks.map((link) => (
            <li key={link.href} className="text-sm">
              <a href={link.href} className="font-medium text-accent hover:underline" rel="noopener noreferrer" target="_blank">
                {link.title}
              </a>
              <p className="text-neutral-600">{link.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">National Exam format (summary)</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Summarized from ACS-distributed National Exam materials for recent cycles. Your local
          section coordinator administers the Local Section Exam and nominates students to the
          National Exam.
        </p>
        <table className="mt-4 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-left">
              <th className="py-2 pr-4 font-medium">Part</th>
              <th className="py-2 pr-4 font-medium">Format</th>
              <th className="py-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {nationalExamFormat.parts.map((p) => (
              <tr key={p.name} className="border-b border-neutral-100">
                <td className="py-2 pr-4">{p.name}</td>
                <td className="py-2 pr-4">{p.format}</td>
                <td className="py-2">{p.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-4 list-disc space-y-1 pl-6 text-sm text-neutral-700">
          {nationalExamFormat.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-neutral-500">
          Sources: {nationalExamFormat.sources.join("; ")}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">Past exams</h2>
        <p className="mt-2 text-sm text-neutral-700">
          ACS releases past National Exams under embargo dates printed on each exam. Do not use a
          recent exam for practice until ACS permits it. Request official PDFs from your{" "}
          <a href="https://www.acs.org/education/olympiad.html" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
            ACS local section
          </a>{" "}
          coordinator rather than unofficial copies when possible.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">Additional learning resources</h2>
        <ul className="mt-3 space-y-3">
          {learningLinks.map((link) => (
            <li key={link.href} className="text-sm">
              <a href={link.href} className="font-medium text-accent hover:underline" rel="noopener noreferrer" target="_blank">
                {link.title}
              </a>
              <p className="text-neutral-600">{link.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <p className="font-medium">Expert review</p>
        <p className="mt-1">
          This guide is student-authored. Equilibrium lessons and problems were checked for internal
          consistency, but have not undergone formal peer review by ACS. Report errors via the
          project repository issues once published.
        </p>
      </section>
    </div>
  );
}