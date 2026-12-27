"use client";

import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { searchResultTypeLabel } from "@/lib/labels";
import type { searchContent } from "@/lib/search";

const suggestions = ["Limiting reactant", "Lewis", "ICE tables", "Buffers", "Nernst"];

export function SearchDialog({ dismiss }: { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [lookup, setLookup] = useState<typeof searchContent>();
  const [error, setError] = useState(false);
  const results = lookup?.(query) ?? [];

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Keep the question bank and its math out of the initial navigation bundle.
    import("@/lib/search")
      .then((m) => setLookup(() => m.searchContent))
      .catch(() => setError(true));
    return () => {
      el.close();
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <dialog
      className="search-panel"
      ref={dialog}
      onCancel={dismiss}
      aria-label="Search the guide"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div>
        <div className="flex items-center gap-3 border-b px-5 py-3">
          <Search size={19} aria-hidden />
          <input
            type="search"
            maxLength={120}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            placeholder="Search lessons and problems…"
            aria-label="Search lessons and problems"
            className="h-10 min-w-0 flex-1 bg-transparent focus-visible:outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === "ArrowDown") {
                const link = dialog.current?.querySelector("a");
                if (link) {
                  e.preventDefault();
                  if (e.key === "Enter") link.click();
                  else link.focus();
                }
              }
            }}
          />
          <button className="icon-btn" aria-label="Close search" onClick={dismiss}>
            <X size={18} />
          </button>
        </div>
        <div
          className="max-h-[60dvh] overflow-y-auto p-3 text-sm"
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            const links = Array.from(e.currentTarget.querySelectorAll("a"));
            const focused = links.findIndex((link) => link === e.target);
            if (focused < 0) return;
            e.preventDefault();
            const next = focused + (e.key === "ArrowDown" ? 1 : -1);
            if (next < 0) dialog.current?.querySelector("input")?.focus();
            else links[next]?.focus();
          }}
        >
          <p className="sr-only" role="status">
            {results.length > 0 ? results.length + " results" : ""}
          </p>
          {error ? (
            <p role="alert" className="p-3">
              Search failed to load. Try reloading this page.
            </p>
          ) : query.trim().length < 2 ? (
            <div className="p-3">
              <p className="nav-label mb-3">Try a topic</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    className="pill-btn"
                    onClick={() => {
                      setQuery(s);
                      dialog.current?.querySelector("input")?.focus();
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            results.map((r) => (
              <Link
                key={r.id}
                href={r.href}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  dismiss();
                  const url = new URL(r.href, window.location.origin);
                  if (url.pathname === window.location.pathname && url.hash) {
                    e.preventDefault();
                    window.history.pushState(null, "", r.href);
                    window.dispatchEvent(new HashChangeEvent("hashchange"));
                    document.getElementById(url.hash.slice(1))?.scrollIntoView();
                  }
                }}
                className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted focus-visible:bg-muted"
              >
                <span className="min-w-0 flex-1">
                  <strong className="block font-semibold">{r.title}</strong>
                  <span className="text-ui-meta text-muted-foreground">
                    {searchResultTypeLabel(r.type)} · {r.snippet}
                  </span>
                </span>
                <ArrowRight size={16} aria-hidden />
              </Link>
            ))
          ) : (
            <p className="p-3" role="status">
              {lookup ? "No matches. Try a topic, formula, or problem ID." : "Loading…"}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
