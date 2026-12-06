"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { searchContent } from "@/lib/search";
import { searchResultTypeLabel } from "@/lib/labels";
import { useTheme } from "@/components/ThemeProvider";
import { PathNavMenu } from "./PathNavMenu";

const secondaryLinks = [
  { href: "/practice", label: "Practice" },
  { href: "/resources", label: "Resources" },
  { href: "/progress", label: "My progress" },
];

function SecondaryLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active =
    pathname === href ||
    (href === "/practice" && pathname.startsWith("/practice")) ||
    (href === "/progress" && pathname.startsWith("/progress")) ||
    (href === "/resources" && pathname.startsWith("/resources"));

  return (
    <Link
      href={href}
      className={`rounded-md px-2.5 py-1.5 text-sm ${
        active ? "font-medium text-primary" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = query.length >= 2 ? searchContent(query) : [];
  const { resolved, setTheme } = useTheme();
  const pathname = usePathname();

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      inputRef.current?.focus();
      setSearchOpen(true);
    }
    if (e.key === "Escape") {
      setSearchOpen(false);
      setMobileOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function cycleTheme() {
    setTheme(resolved === "dark" ? "light" : "dark");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="mx-auto flex max-w-[100rem] flex-col px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center gap-3">
          <Link
            href="/"
            className="shrink-0 text-base font-semibold tracking-tight text-foreground"
          >
            USNCO Guide
          </Link>

          <div className="hidden flex-1 lg:flex">
            <PathNavMenu />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative hidden min-w-[12rem] sm:block sm:max-w-xs lg:max-w-sm">
              <label className="sr-only" htmlFor="site-search">
                Search lessons and problems
              </label>
              <input
                id="site-search"
                ref={inputRef}
                type="search"
                value={query}
                placeholder="Search (Ctrl+K)"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                className="ui-input h-9 w-full"
              />
              <SearchResults
                open={searchOpen}
                query={query}
                results={results}
                onPick={() => {
                  setSearchOpen(false);
                  setQuery("");
                }}
              />
            </div>
            <button
              type="button"
              onClick={cycleTheme}
              className="rounded-md border border-input px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted"
              aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} theme`}
            >
              {resolved === "dark" ? "Light" : "Dark"}
            </button>
            <button
              type="button"
              className="rounded-md border border-input px-2.5 py-1.5 text-sm lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setMobileOpen((v) => !v)}
            >
              Menu
            </button>
          </div>
        </div>

        <nav
          aria-label="Site sections"
          className="hidden h-10 items-center gap-1 border-t border-border/60 lg:flex"
        >
          {secondaryLinks.map((l) => (
            <SecondaryLink key={l.href} href={l.href} label={l.label} />
          ))}
          <Link
            href="/diagnostic"
            className="ml-auto rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            Find your starting point
          </Link>
        </nav>

        <div className="relative pb-3 sm:hidden">
          <input
            type="search"
            aria-label="Search"
            placeholder="Search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            className="ui-input h-9 w-full"
          />
          <SearchResults
            open={searchOpen}
            query={query}
            results={results}
            onPick={() => {
              setSearchOpen(false);
              setQuery("");
            }}
          />
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-border bg-card px-4 py-4 sm:px-6 lg:hidden"
        >
          <PathNavMenu className="flex-col items-stretch gap-2" />
          <ul className="mt-4 space-y-1 border-t border-border pt-4">
            {secondaryLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-md px-2 py-2 text-sm font-medium hover:bg-muted"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/diagnostic"
                className="block rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted"
              >
                Find your starting point
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function SearchResults({
  open,
  query,
  results,
  onPick,
}: {
  open: boolean;
  query: string;
  results: ReturnType<typeof searchContent>;
  onPick: () => void;
}) {
  if (!open) return null;
  if (query.length >= 2 && results.length === 0) {
    return (
      <p className="absolute top-full z-50 mt-1 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-md">
        No results. Try another keyword.
      </p>
    );
  }
  if (results.length === 0) return null;
  return (
    <ul
      className="absolute top-full z-50 mt-1 max-h-72 w-full overflow-auto rounded-md border border-border bg-card py-1 shadow-md"
      role="listbox"
    >
      {results.map((r) => (
        <li key={r.id}>
          <Link
            href={r.href}
            className="block px-3 py-2 text-sm hover:bg-muted"
            onClick={onPick}
          >
            <span className="font-medium text-foreground">{r.title}</span>
            <span className="ml-2 text-xs text-muted-foreground">
              {searchResultTypeLabel(r.type)}
            </span>
            <p className="text-xs text-muted-foreground">{r.snippet}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}