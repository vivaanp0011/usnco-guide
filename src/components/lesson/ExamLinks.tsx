import { ArrowUpRight, FileText } from "lucide-react";
import { examPractice, papers, paperUrl, questionAnchor } from "../../../content/exam-practice";

export function ExamLinks({ slug }: { slug: string }) {
  return (
    <section className="exam-links" aria-labelledby="past-exams">
      <h2 id="past-exams">Try a past exam</h2>
      <p>
        Open the ACS paper in a new tab. Give the question a first attempt before checking the hint
        or key.
      </p>
      <ul>
        {examPractice[slug]?.map(([id, q, page, focus]) => (
          <li key={id + q} id={questionAnchor(id, q)}>
            <a href={paperUrl(id, page)} target="_blank" rel="noreferrer">
              <FileText size={17} /> {papers[id].label} · Q{q} <ArrowUpRight size={15} />
              <small>PDF p. {page}</small>
            </a>
            <details>
              <summary>
                Hint
                <span className="sr-only">
                  {" "}
                  for {papers[id].label} question {q}
                </span>
              </summary>
              <p>{focus}</p>
            </details>
            <a
              href={paperUrl(id, papers[id].key)}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              {id === "written" ? "Solutions" : "Key"}
              <span className="sr-only"> for {papers[id].label}</span> <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
