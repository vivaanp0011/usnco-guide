"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { lessons, pathLabels, units } from "../../../content/curriculum";
import { site } from "../../../content/site";
import { useProgress } from "@/components/ProgressProvider";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/practice", label: "Practice" },
  { href: "/diagnostic", label: "Diagnostic" },
  { href: "/progress", label: "Progress" },
  { href: "/resources", label: "Resources" },
];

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
  const { progress } = useProgress();

  const curriculumUnits = units
    .map((u) => ({
      ...u,
      lessonMetas: u.lessonSlugs
        .map((slug) => lessons.find((l) => l.slug === slug))
        .filter(Boolean),
    }))
    .filter((u) => u.lessonMetas.some((l) => l?.status === "published"));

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
        <div className="mt-6 space-y-5">
          {curriculumUnits.map((u) => (
            <div key={u.id}>
              <p className="px-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                {pathLabels[u.path]}
              </p>
              <p className="px-2 text-sm font-medium leading-snug">{u.title}</p>
              <ul className="mt-1 space-y-0.5">
                {u.lessonMetas.map((lesson) => {
                  if (!lesson || lesson.status !== "published") return null;
                  const done = progress.completedLessons.includes(lesson.slug);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/lessons/${lesson.slug}`}
                        onClick={onClose}
                        className="flex items-start gap-2 rounded px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${done ? "bg-primary" : "bg-border"}`}
                          aria-hidden
                        />
                        <span className="line-clamp-2 leading-snug">{lesson.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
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