"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { lessons, pathLabels, units } from "../../../content/curriculum";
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
          ? "bg-accent/10 font-medium text-accent"
          : "text-neutral-700 hover:bg-neutral-100"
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
      <div className="border-b border-neutral-200 px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-neutral-900">
          USNCO Guide
        </Link>
        <p className="mt-1 text-xs text-neutral-500">Free chemistry olympiad study guide</p>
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
            <p className="px-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              {pathLabels.national}
            </p>
            <p className="px-2 pb-1 text-sm font-medium text-neutral-800">{eqUnit.title}</p>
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
                        className="flex items-center gap-2 rounded px-2 py-1 text-sm text-neutral-700 hover:bg-neutral-100"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${done ? "bg-accent" : "bg-neutral-300"}`}
                          aria-hidden
                        />
                        <span className="line-clamp-2">{lesson.title}</span>
                      </Link>
                    ) : (
                      <span className="flex items-center gap-2 px-2 py-1 text-sm text-neutral-400">
                        <span className="rounded border border-neutral-200 px-1 text-[10px] uppercase">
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
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-neutral-200 bg-white lg:block">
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
          <aside className="relative z-50 h-full w-72 max-w-[85vw] bg-white shadow-lg">
            {panel}
          </aside>
        </div>
      )}
    </>
  );
}