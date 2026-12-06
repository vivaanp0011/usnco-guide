"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { searchContent } from "@/lib/search";
import { searchResultTypeLabel } from "@/lib/labels";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const primaryNavLinks = [
  { href: "/study/foundations", label: "Foundations" },
  { href: "/study/local", label: "Local" },
  { href: "/study/national", label: "National" },
  { href: "/lessons", label: "Lessons" },
  { href: "/practice", label: "Practice" },
  { href: "/progress", label: "Progress" },
  { href: "/resources", label: "Resources" },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isNavActive(pathname: string, href: string): boolean {
  if (href === "/study/foundations") return pathname === "/study/foundations";
  if (href === "/study/local") return pathname === "/study/local";
  if (href === "/study/national") return pathname === "/study/national";
  if (href === "/lessons") {
    return (
      pathname === "/lessons" ||
      pathname.startsWith("/lessons/") ||
      pathname === "/curriculum" ||
      pathname === "/study"
    );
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
  const { resolved, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const results = query.trim().length >= 2 ? searchContent(query.trim()) : [];

  const openSearch = useCallback(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : searchTriggerRef.current;
    setMobileOpen(false);
    setSearchOpen(true);
  }, []);

  const closeSearch = useCallback((restoreFocus = true) => {
    setSearchOpen(false);
    setQuery("");
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        const target = previousFocusRef.current ?? searchTriggerRef.current;
        if (target && document.contains(target)) {
          target.focus();
        }
      });
    }
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (searchOpen) {
          closeSearch(true);
        } else {
          openSearch();
        }
      } else if (e.key === "Escape") {
        if (searchOpen) {
          e.preventDefault();
          closeSearch(true);
        } else if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, mobileOpen, openSearch, closeSearch]);

  useEffect(() => {
    if (!searchOpen) return;

    const backgroundEls = [
      headerRef.current,
      document.getElementById("app-main-content"),
      document.getElementById("app-site-footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    for (const el of backgroundEls) {
      el.inert = true;
      el.setAttribute("aria-hidden", "true");
    }

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    function onFocusTrap(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      const container = dialogRef.current;
      if (!container) return;
      const focusables = [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
        (el) => el.offsetParent !== null,
      );
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !container.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last || !container.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onFocusTrap, true);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", onFocusTrap, true);
      document.body.style.overflow = prevOverflow;
      for (const el of backgroundEls) {
        el.inert = false;
        el.removeAttribute("aria-hidden");
      }
    };
  }, [searchOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [pathname]);

  const themeLabel = resolved === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap font-[family-name:var(--font-display)] text-lg font-medium tracking-tight text-foreground"
          >
            USNCO Guide
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
            {primaryNavLinks.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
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

          <div className="flex shrink-0 items-center gap-2">
            <button
              ref={searchTriggerRef}
              type="button"
              onClick={openSearch}
              aria-label="Search lessons and problems (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-input bg-background text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground"
            >
              <Search className="size-4" aria-hidden />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-input bg-background text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground"
            >
              {resolved === "dark" ? (
                <Sun className="size-4" aria-hidden />
              ) : (
                <Moon className="size-4" aria-hidden />
              )}
            </button>

            <Link
              href="/diagnostic"
              className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-md bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85 sm:inline-flex"
            >
              Diagnostic
            </Link>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-input bg-background text-foreground transition-colors duration-150 hover:border-foreground lg:hidden"
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden />
              ) : (
                <Menu className="size-4" aria-hidden />
              )}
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
              {primaryNavLinks.map((item) => {
                const active = isNavActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block py-3 text-ui transition-colors duration-150",
                        active
                          ? "font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground",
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
                  className="block rounded-md bg-foreground px-4 py-2.5 text-center text-sm font-medium text-background"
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
          onClick={() => closeSearch(true)}
        >
          <div
            ref={dialogRef}
            className="w-full max-w-xl overflow-hidden rounded-md border border-input bg-background shadow-2xl"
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
                className="w-full bg-transparent text-ui text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => closeSearch(true)}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              <p className="sr-only" role="status" aria-live="polite">
                {query.trim().length < 2
                  ? "Type at least 2 characters to search."
                  : results.length === 0
                    ? `No matches for ${query.trim()}.`
                    : `${results.length} result${results.length === 1 ? "" : "s"} found.`}
              </p>
              {query.trim().length < 2 ? (
                <p className="px-4 py-8 text-center text-ui-meta text-muted-foreground">
                  Type at least 2 characters to search lessons, subjects, or problem IDs.
                </p>
              ) : results.length === 0 ? (
                <p className="px-4 py-8 text-center text-ui-meta text-muted-foreground">
                  No matches for “{query.trim()}”.
                </p>
              ) : (
                <ul aria-label="Search results" className="divide-y divide-border">
                  {results.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={r.href}
                        onClick={() => closeSearch(false)}
                        className="block px-4 py-3 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-ui font-medium text-foreground">{r.title}</span>
                          <span className="shrink-0 font-mono text-xs text-muted-foreground">
                            {searchResultTypeLabel(r.type)}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-ui-meta text-muted-foreground">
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