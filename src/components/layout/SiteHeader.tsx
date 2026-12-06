"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { searchContent } from "@/lib/search";

export function SiteHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = query.length >= 2 ? searchContent(query) : [];

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    },
    [],
  );

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-8">
        <button
          type="button"
          className="rounded border border-neutral-300 px-2 py-1 text-sm lg:hidden"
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
            className="w-full rounded border border-neutral-300 px-3 py-1.5 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
          {open && results.length > 0 && (
            <ul
              className="absolute top-full mt-1 max-h-72 w-full overflow-auto rounded border border-neutral-200 bg-white py-1 shadow-md"
              role="listbox"
            >
              {results.map((r) => (
                <li key={r.id}>
                  <Link
                    href={r.href}
                    className="block px-3 py-2 text-sm hover:bg-neutral-50"
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <span className="font-medium text-neutral-900">{r.title}</span>
                    <span className="ml-2 text-xs text-neutral-500">{r.type}</span>
                    <p className="text-xs text-neutral-600">{r.snippet}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {open && query.length >= 2 && results.length === 0 && (
            <p className="absolute top-full mt-1 w-full rounded border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600">
              No results. Try another keyword.
            </p>
          )}
        </div>
      </div>
    </header>
  );
}