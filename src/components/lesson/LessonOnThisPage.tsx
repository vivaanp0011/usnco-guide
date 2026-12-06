"use client";

import { useEffect, useState } from "react";

type Item = { id: string; text: string };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function LessonOnThisPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const headings = document.querySelectorAll(".lesson-content h2");
    const seen = new Map<string, number>();
    const next: Item[] = [];
    headings.forEach((h) => {
      const text = h.textContent ?? "";
      const base = slugify(text) || `section-${next.length}`;
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      const id = n === 0 ? base : `${base}-${n + 1}`;
      h.id = id;
      next.push({ id, text });
    });
    setItems(next);
  }, []);

  if (items.length < 2) return null;

  return (
    <nav aria-label="On this page" className="mb-6 rounded-md border border-border bg-muted/30">
      <button
        type="button"
        className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium text-foreground"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        On this page
        <span className="text-muted-foreground" aria-hidden>
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <ul className="space-y-1 border-t border-border px-4 py-3 text-sm">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="link block leading-snug py-0.5">
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}