"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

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
    <nav aria-label="On this page" className="mb-10 border-y border-border">
      <button
        type="button"
        className="flex w-full items-center justify-between py-3 text-left text-sm text-foreground"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>
          Contents{" "}
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            ({items.length})
          </span>
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform duration-150",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      {open && (
        <ol className="space-y-1.5 border-t border-border py-3.5 text-sm">
          {items.map((item, idx) => (
            <li key={item.id} className="flex items-baseline gap-3">
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="link leading-snug"
              >
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}