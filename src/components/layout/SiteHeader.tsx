"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { searchContent } from "@/lib/search";
import { site } from "../../../content/site";
import { useTheme } from "@/components/ThemeProvider";

export function SiteHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = query.length >= 2 ? searchContent(query) : [];
  const { resolved, setTheme } = useTheme();

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      inputRef.current?.focus();
      setOpen(true);
    }
    if (e.key === "Escape") setOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  function cycleTheme() {
    setTheme(resolved === "dark" ? "light" : "dark");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-10">
        <button
          type="button"
          className="rounded border border-input px-2 py-1 text-sm lg:hidden"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          Menu
        </button>
        <div className="relative max-w-md flex-1">
          <label className="sr-only" htmlFor="site-search">
            Search lessons and problems
          </label>
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            placeholder="Search (Ctrl+K)"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            className="h-9 w-full rounded-md border border-input bg-card px-2.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
          {open && results.length > 0 && (
            <ul
              className="absolute top-full mt-1 max-h-72 w-full overflow-auto rounded-md border border-border bg-card py-1 shadow-md"
              role="listbox"
            >
              {results.map((r) => (
                <li key={r.id}>
                  <Link
                    href={r.href}
                    className="block px-3 py-2 text-sm hover:bg-muted"
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <span className="font-medium text-foreground">{r.title}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{r.type}</span>
                    <p className="text-xs text-muted-foreground">{r.snippet}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {open && query.length >= 2 && results.length === 0 && (
            <p className="absolute top-full mt-1 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
              No results. Try another keyword.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={cycleTheme}
          className="rounded-md border border-input px-2 py-1 text-sm text-muted-foreground hover:bg-muted"
          aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} theme`}
        >
          {resolved === "dark" ? "Light" : "Dark"}
        </button>
        <a
          href={site.githubUrl}
          className="hidden text-sm link sm:inline"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}