"use client";

import { useEffect, useState } from "react";

type Item = { id: string; text: string };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function LessonTableOfContents() {
  const [items, setItems] = useState<Item[]>([]);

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

  if (items.length < 3) return null;

  return (
    <nav
      aria-label="On this page"
      className="hidden xl:block xl:w-52 xl:shrink-0"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        On this page
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="link block leading-snug hover:underline">
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}