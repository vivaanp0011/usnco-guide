"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { lessons } from "../../../content/curriculum";
import { subjectShortLabel } from "@/lib/labels";
import {
  getSubjectGroupsForPath,
  pathNavLabels,
  studyPathHref,
} from "@/lib/study-paths";
import type { PathId } from "@/lib/types";

const paths: PathId[] = ["foundations", "local", "national"];

function PathDropdown({
  path,
  active,
}: {
  path: PathId;
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const groups = getSubjectGroupsForPath(path);
  const href = studyPathHref(path);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <div ref={wrapRef} className="relative w-full lg:w-auto">
      <div
        className={`flex w-full items-stretch rounded-md border text-sm ${
          active ? "border-primary/50 bg-accent" : "border-transparent"
        }`}
      >
        <Link
          href={href}
          className={`rounded-l-md px-2.5 py-2 font-medium hover:bg-muted/80 sm:px-3 ${
            active ? "text-accent-foreground" : "text-foreground"
          }`}
          onClick={() => setOpen(false)}
        >
          {pathNavLabels[path]}
        </Link>
        <button
          type="button"
          className="rounded-r-md border-l border-border/60 px-2 py-2 text-muted-foreground hover:bg-muted/80"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${pathNavLabels[path]} menu`}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="block text-[10px] leading-none">
            ▼
          </span>
        </button>
      </div>
      {open && (
        <div
          id={panelId}
          role="menu"
          className="left-0 top-full z-50 mt-1 max-h-[min(70vh,24rem)] w-full overflow-y-auto rounded-md border border-border bg-card py-1 shadow-lg lg:absolute lg:w-[min(100vw-2rem,18rem)]"
        >
          <Link
            href={href}
            role="menuitem"
            className="block px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
            onClick={close}
          >
            Path overview
          </Link>
          <div className="my-1 border-t border-border" />
          {groups.map((g) => (
            <div key={g.subjectId} className="px-2 py-1">
              <p className="px-1 text-[11px] font-medium text-muted-foreground">
                {subjectShortLabel(g.subjectId)}
              </p>
              <ul className="mt-0.5">
                {g.units.map((unit) => {
                  const publishedSlugs = unit.lessonSlugs.filter(
                    (slug) => lessons.find((l) => l.slug === slug)?.status === "published",
                  );
                  return publishedSlugs.map((slug) => {
                    const lesson = lessons.find((l) => l.slug === slug)!;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/lessons/${slug}`}
                          role="menuitem"
                          className="block rounded px-2 py-1 text-sm leading-snug text-foreground hover:bg-muted"
                          onClick={close}
                        >
                          {lesson.title}
                        </Link>
                      </li>
                    );
                  });
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PathNavMenu({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const current: PathId | null = pathname.startsWith("/study/foundations")
    ? "foundations"
    : pathname.startsWith("/study/local")
      ? "local"
      : pathname.startsWith("/study/national")
        ? "national"
        : pathname.startsWith("/lessons/")
          ? lessons.find((l) => l.slug === pathname.replace("/lessons/", "").split("/")[0])
              ?.path ?? null
          : null;

  return (
    <nav aria-label="Study paths" className={`flex flex-wrap items-center gap-1 sm:gap-2 ${className}`}>
      {paths.map((path) => (
        <PathDropdown key={path} path={path} active={current === path} />
      ))}
    </nav>
  );
}