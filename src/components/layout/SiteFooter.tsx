import Link from "next/link";
import { site } from "../../../content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-8 text-sm text-muted-foreground lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="text-foreground">
            {site.name} by{" "}
            <a href={site.authorUrl} className="link" target="_blank" rel="noopener noreferrer">
              {site.author}
            </a>
          </p>
          <p>Free and open source. Independent of the American Chemical Society.</p>
        </div>
        <div className="flex flex-col gap-1 sm:text-right">
          <a href={site.githubUrl} className="link" target="_blank" rel="noopener noreferrer">
            {site.githubRepo}
          </a>
          <Link href="/resources" className="link">
            Sources and exam format
          </Link>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-4xl text-xs">
        Not affiliated with or endorsed by the American Chemical Society.
      </p>
    </footer>
  );
}