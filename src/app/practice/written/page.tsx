import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { writtenIndex } from "../../../../content/written-index";
import { paperUrl } from "../../../../content/exam-practice";
import { itemListNode, jsonLdGraph, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { WrittenList } from "./WrittenList";

const title = "USNCO written practice";
const path = "/practice/written";
export const metadata = pageMetadata({
  title,
  path,
  description:
    "Practice chemistry free responses with multi-part problems, printable worksheets, detailed solutions and partial-credit checklists for the USNCO National Exam.",
});

export default function WrittenDirectory() {
  return (
    <div className="written-width">
      <JsonLd
        data={jsonLdGraph([
          itemListNode({
            name: title,
            path,
            items: writtenIndex.map((row) => ({ name: row.title, path: path + "/" + row.slug })),
          }),
        ])}
      />
      <Link href="/practice" className="more mb-5">
        <ArrowLeft size={15} /> Practice
      </Link>
      <header className="page-intro">
        <p className="eyebrow">National Exam · Part II</p>
        <h1 className="page-title">Written practice</h1>
        <p>
          Choose a problem and show your work on paper or in the space provided. Finish all four
          parts before you open the solutions. Then give yourself credit for each step you
          justified.
        </p>
      </header>
      <WrittenList />
      <section className="study-next">
        <h2 className="section-heading">Ready for a full paper?</h2>
        <p>
          These are original exercises with self-assessment criteria. The American Chemical Society
          publishes official questions and scoring guides separately.
        </p>
        <div className="flex flex-wrap gap-5">
          <a href={paperUrl("written")} target="_blank" rel="noreferrer" className="more">
            2026 Part II paper <ArrowUpRight size={16} />
          </a>
          <a href={paperUrl("written", 19)} target="_blank" rel="noreferrer" className="more">
            Official solutions <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
