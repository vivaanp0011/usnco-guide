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
          ? "bg-sky-400/10 font-medium text-sky-300"
          : "text-zinc-300 hover:bg-muted"
      }`}
    >
      {label}
    </Link>
  );
}

export function Sidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const { progress } = useProgress();
  const nationalUnits = units.filter((u) => u.path === "national");
  const eqUnit = nationalUnits.find((u) => u.id === "equilibrium-core");

  const panel = (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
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
        {eqUnit && (
          <div className="mt-6">
            <p className="px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {pathLabels.national}
            </p>
            <p className="px-2 pb-1 text-sm font-medium text-zinc-200">{eqUnit.title}</p>
            <ul className="mt-1 space-y-0.5">
              {eqUnit.lessonSlugs.map((slug) => {
                const lesson = lessons.find((l) => l.slug === slug);
                if (!lesson) return null;
                const done = progress.completedLessons.includes(slug);
                const published = lesson.status === "published";
                return (
                  <li key={slug}>
                    {published ? (
                      <Link
                        href={`/lessons/${slug}`}
                        onClick={onClose}
                        className="flex items-center gap-2 rounded px-2 py-1 text-sm text-zinc-300 hover:bg-muted"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${done ? "bg-zinc-100" : "bg-zinc-700"}`}
                          aria-hidden
                        />
                        <span className="line-clamp-2">{lesson.title}</span>
                      </Link>
                    ) : (
                      <span className="flex items-center gap-2 px-2 py-1 text-sm text-zinc-500">
                        <span className="rounded border border-border px-1 text-[10px] uppercase">
                          Planned
                        </span>
                        {lesson.title}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
      <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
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
      <aside className="hidden w-64 shrink-0 border-r border-border bg-black lg:block">
        {panel}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/30"
            aria-label="Close menu"
            onClick={onClose}
          />
          <aside className="relative z-50 h-full w-72 max-w-[85vw] border-r border-border bg-black shadow-lg">
            {panel}
          </aside>
        </div>
      )}
    </>
  );
}