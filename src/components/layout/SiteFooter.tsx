"use client";

import Link from "next/link";
import { site } from "../../../content/site";
import { useTheme } from "@/components/ThemeProvider";

export function SiteFooter() {
  const { resolved, toggleTheme } = useTheme();

  return (
    <footer className="mt-20 border-t border-border px-5 py-12 text-ui text-muted-foreground sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="font-[family-name:var(--font-display)] text-base font-medium text-foreground">
            {site.name}{" "}
            <span className="font-sans text-sm font-normal text-muted-foreground">
              —{" "}
              <a
                href={site.authorUrl}
                className="link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.author}
              </a>
            </span>
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-ui-meta">
            <a href={site.githubUrl} className="link" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <span aria-hidden>·</span>
            <Link href="/usnco-2027" className="link">
              2027 dates
            </Link>
            <span aria-hidden>·</span>
            <Link href="/resources" className="link">
              Format &amp; sources
            </Link>
            <span aria-hidden>·</span>
            <Link href="/lessons" className="link">
              All lessons
            </Link>
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:items-end">
          <button
            type="button"
            onClick={toggleTheme}
            className="h-9 rounded-md border border-border px-3.5 text-xs font-medium text-foreground transition-colors duration-150 hover:border-foreground"
          >
            {resolved === "dark" ? "Paper (light)" : "Ink (dark)"}
          </button>
          <p className="max-w-md text-ui-meta sm:text-right">
            Independent open-source study material. Not affiliated with or endorsed by the American
            Chemical Society.
          </p>
        </div>
      </div>
    </footer>
  );
}