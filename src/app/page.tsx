import Link from "next/link";
import { getPublishedLessons, pathLabels, units } from "../../content/curriculum";
import type { PathId } from "@/lib/types";

const paths: PathId[] = ["foundations", "local", "national"];

export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
        Study for the U.S. National Chemistry Olympiad
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-700">
        USNCO Guide is a free, student-written study site inspired by the clarity of USACO Guide.
        It answers three questions:{" "}
        <strong className="font-medium text-neutral-900">What should I learn next?</strong>{" "}
        <strong className="font-medium text-neutral-900">How do I understand it?</strong>{" "}
        <strong className="font-medium text-neutral-900">What should I practice?</strong>
      </p>
      <p className="mt-3 text-neutral-600">
        Learning paths below are organized by this guide for Foundations, Local Exam preparation,
        and National Exam preparation—they are not official ACS competition divisions.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/lessons/dynamic-equilibrium"
          className="rounded bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-dark"
        >
          Start learning
        </Link>
        <Link
          href="/diagnostic"
          className="rounded border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50"
        >
          Take a diagnostic
        </Link>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-neutral-900">Learning paths</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {paths.map((path) => {
            const pathUnits = units.filter((u) => u.path === path);
            const publishedInPath = getPublishedLessons().filter((l) => l.path === path).length;
            return (
              <div key={path} className="rounded-md border border-neutral-200 p-4">
                <span className="text-sm font-semibold text-accent">{pathLabels[path]}</span>
                <p className="mt-1 text-xs text-neutral-500">
                  {publishedInPath} lesson{publishedInPath === 1 ? "" : "s"} published
                </p>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  {pathUnits.map((u) => (
                    <li key={u.id}>
                      <Link href={`/curriculum#${u.id}`} className="hover:underline">
                        {u.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-12 rounded-md border border-neutral-200 bg-neutral-50 p-5">
        <h2 className="text-lg font-semibold text-neutral-900">Now available: Chemical equilibrium</h2>
        <p className="mt-2 text-neutral-700">
          Seven lessons, twenty practice problems, a mastery quiz, and worked examples with
          understanding checks. More units are listed in the curriculum as{" "}
          <span className="rounded border border-neutral-300 px-1 text-xs uppercase">Planned</span>.
        </p>
        <Link href="/practice?topic=equilibrium" className="mt-3 inline-block text-sm text-accent hover:underline">
          Practice equilibrium problems →
        </Link>
      </section>
    </div>
  );
}