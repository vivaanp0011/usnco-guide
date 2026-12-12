import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { writtenIndex } from "../../../../../content/written-index";
import { writtenSets } from "../../../../../content/written";
import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { WrittenWorksheet } from "./WrittenWorksheet";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return writtenIndex.map(({ slug }) => ({ slug }));
}

function lookup(slug: string) {
  const entry = writtenIndex.find((row) => row.slug === slug);
  if (!entry) notFound();
  const sheet = writtenSets[entry.slug];
  const seo = {
    title: entry.title,
    path: "/practice/written/" + slug,
    description:
      entry.focus +
      ". Try a four-part chemistry problem, then review worked solutions and score your reasoning.",
  };
  return { entry, sheet, seo };
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(lookup((await params).slug).seo);
}

export default async function WrittenExercise({ params }: Props) {
  const { entry, sheet, seo } = lookup((await params).slug);
  const index = writtenIndex.indexOf(entry);
  return (
    <div className="written-width worksheet">
      <JsonLd
        data={pageLearningResource({
          name: entry.title,
          path: seo.path,
          description: seo.description,
        })}
      />
      <div className="no-print mb-6">
        <Link href="/practice/written" className="more">
          <ArrowLeft size={16} /> Written practice
        </Link>
      </div>
      <header className="page-intro">
        <p className="eyebrow">
          Written problem {String(index + 1).padStart(2, "0")} · {entry.minutes} min ·{" "}
          {2 * sheet.parts.length} points
        </p>
        <h1 className="page-title">{entry.title}</h1>
      </header>
      <section className="given-data" aria-label="Problem data">
        <p>{sheet.intro}</p>
        {sheet.headers && (
          <div className="scroll-table" role="region" aria-label="Experimental data" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  {sheet.headers.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sheet.rows?.map(([label, ...values]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {values.map((value, i) => (
                      <td key={i}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <WrittenWorksheet key={entry.slug} slug={entry.slug} parts={sheet.parts} />
    </div>
  );
}
