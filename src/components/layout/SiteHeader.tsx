"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { searchContent } from "@/lib/search";
import { searchResultTypeLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/study", label: "Study paths" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/practice", label: "Practice" },
  { href: "/progress", label: "Progress" },
  { href: "/resources", label: "Resources" },
];

function isNavActive(pathname: string, href: string): boolean {
  if (href === "/study") {
    return pathname === "/study" || pathname.startsWith("/study/") || pathname.startsWith("/lessons");
  }
  if (href === "/practice") {
    return pathname.startsWith("/practice") || pathname.startsWith("/quiz");
  }
  if (href === "/resources") {
    return pathname.startsWith("/resources") || pathname === "/usnco-2027";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = query.trim().length >= 2 ? searchContent(query.trim()) : [];

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    setQuery("");
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap font-[family-name:var(--font-display)] text-lg font-medium tracking-tight text-foreground"
          >
            USNCO Guide
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "shrink-0 whitespace-nowrap text-sm transition-colors duration-150",
                    active
                      ? "font-medium text-foreground underline decoration-foreground decoration-1 underline-offset-[6px]"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search lessons and problems (Ctrl+K)"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground"
            >
              <Search className="size-4" aria-hidden />
            </button>

            <Link
              href="/diagnostic"
              className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-sm bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85 sm:inline-flex"
            >
              Diagnostic
            </Link>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors duration-150 hover:border-foreground lg:hidden"
            >
              {mobileOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-4 sm:px-8 lg:hidden"
          >
            <ul className="divide-y divide-border">
              {navLinks.map((item) => {
                const active = isNavActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block py-3 text-sm transition-colors duration-150",
                        active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-4">
                <Link
                  href="/diagnostic"
                  className="block rounded-sm bg-foreground px-4 py-2.5 text-center text-sm font-medium text-background"
                >
                  Take the diagnostic
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search lessons and practice problems"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-xs"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-sm border border-border bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <label htmlFor="site-search-modal" className="sr-only">
                Search lessons and problems
              </label>
              <input
                id="site-search-modal"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search lessons, subjects, or problem IDs..."
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {query.trim().length < 2 ? (
                <p className="px-4 py-8 text-center text-ui-meta text-muted-foreground">
                  Type at least 2 characters to search the guide.
                </p>
              ) : results.length === 0 ? (
                <p className="px-4 py-8 text-center text-ui-meta text-muted-foreground">
                  No matches for “{query.trim()}”.
                </p>
              ) : (
                <ul role="listbox" className="divide-y divide-border">
                  {results.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={r.href}
                        onClick={closeSearch}
                        className="block px-4 py-3 transition-colors hover:bg-muted"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-medium text-foreground">{r.title}</span>
                          <span className="shrink-0 font-mono text-xs text-muted-foreground">
                            {searchResultTypeLabel(r.type)}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                          {r.snippet}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}