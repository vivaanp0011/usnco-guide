"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { lessons, pathLabels, units } from "../../../content/curriculum";
import { site } from "../../../content/site";
import { useProgress } from "@/components/ProgressProvider";
import type { PathId } from "@/lib/types";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/practice", label: "Practice" },
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/progress", label: "Progress" },
  { href: "/resources", label: "Resources" },
];

const paths: PathId[] = ["foundations", "local", "national"];

function NavItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={`block rounded px-2 py-1.5 text-sm ${
        active
          ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}

export function Sidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const { progress } = useProgress();

  const currentSlug = pathname.startsWith("/lessons/")
    ? pathname.replace("/lessons/", "").split("/")[0]
    : null;
  const currentLesson = lessons.find((l) => l.slug === currentSlug);
  const currentPath = currentLesson?.path ?? "foundations";
  const currentUnitId = currentLesson?.unitId;

  const [openPaths, setOpenPaths] = useState<Record<PathId, boolean>>({
    foundations: false,
    local: false,
    national: false,
  });
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setOpenPaths((p) => ({ ...p, [currentPath]: true }));
    if (currentUnitId) setOpenUnits((u) => ({ ...u, [currentUnitId]: true }));
  }, [currentPath, currentUnitId]);

  const unitsByPath = useMemo(() => {
    const map: Record<PathId, typeof units> = { foundations: [], local: [], national: [] };
    for (const u of units) {
      const hasPublished = u.lessonSlugs.some(
        (slug) => lessons.find((l) => l.slug === slug)?.status === "published",
      );
      if (hasPublished) map[u.path].push(u);
    }
    return map;
  }, []);

  const panel = (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          USNCO Guide
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">by {site.author}</p>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Main">
        <ul className="space-y-1">
          {navLinks.map((l) => (
            <li key={l.href}>
              <NavItem href={l.href} label={l.label} />
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-2">
          {paths.map((path) => {
            const pathUnits = unitsByPath[path];
            if (pathUnits.length === 0) return null;
            const pathOpen = openPaths[path];
            return (
              <div key={path} className="rounded-md border border-sidebar-border/80">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-2 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:bg-muted/40"
                  onClick={() => setOpenPaths((o) => ({ ...o, [path]: !o[path] }))}
                  aria-expanded={pathOpen}
                >
                  {pathLabels[path]}
                  <span aria-hidden>{pathOpen ? "−" : "+"}</span>
                </button>
                {pathOpen && (
                  <div className="space-y-1 border-t border-sidebar-border/60 px-1 pb-2 pt-1">
                    {pathUnits.map((u) => {
                      const unitOpen = openUnits[u.id] ?? false;
                      const publishedLessons = u.lessonSlugs
                        .map((slug) => lessons.find((l) => l.slug === slug))
                        .filter((l) => l?.status === "published");
                      return (
                        <div key={u.id}>
                          <button
                            type="button"
                            className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-sm font-medium hover:bg-muted/40"
                            onClick={() =>
                              setOpenUnits((o) => ({ ...o, [u.id]: !o[u.id] }))
                            }
                            aria-expanded={unitOpen}
                          >
                            <span className="line-clamp-2 pr-1 leading-snug">{u.title}</span>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {unitOpen ? "−" : "+"}
                            </span>
                          </button>
                          {unitOpen && (
                            <ul className="mb-2 ml-1 space-y-0.5 border-l border-border pl-2">
                              {publishedLessons.map((lesson) => {
                                if (!lesson) return null;
                                const done = progress.completedLessons.includes(lesson.slug);
                                const active = lesson.slug === currentSlug;
                                return (
                                  <li key={lesson.slug}>
                                    <Link
                                      href={`/lessons/${lesson.slug}`}
                                      onClick={onClose}
                                      className={`flex items-start gap-2 rounded px-1.5 py-1 text-sm leading-snug ${
                                        active
                                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                      }`}
                                    >
                                      <span
                                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${done ? "bg-primary" : "bg-border"}`}
                                        aria-hidden
                                      />
                                      <span className="line-clamp-2">{lesson.title}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>
      <div className="border-t border-sidebar-border px-4 py-3 text-xs text-muted-foreground">
        <a href={site.githubUrl} className="link" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span className="mx-1">·</span>
        <span>MIT</span>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border lg:block">
        {panel}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={onClose}
          />
          <aside className="relative z-50 h-full w-72 max-w-[85vw] border-r border-sidebar-border shadow-lg">
            {panel}
          </aside>
        </div>
      )}
    </>
  );
}