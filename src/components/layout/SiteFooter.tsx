import Link from "next/link";
import { site } from "../../../content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-10 text-ui text-muted-foreground sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-foreground">
            {site.name} ·{" "}
            <a href={site.authorUrl} className="link" target="_blank" rel="noopener noreferrer">
              {site.author}
            </a>
          </p>
          <p>
            <a href={site.githubUrl} className="link" target="_blank" rel="noopener noreferrer">
              View source on GitHub
            </a>
            {" · "}
            <Link href="/usnco-2027" className="link">
              2027 dates
            </Link>
            {" · "}
            <Link href="/resources" className="link">
              Exam format and sources
            </Link>
          </p>
        </div>
        <p className="max-w-md text-ui-meta">
          Not affiliated with or endorsed by the American Chemical Society. USNCO is an ACS program
          name used here only to describe public exam preparation.
        </p>
      </div>
    </footer>
  );
}