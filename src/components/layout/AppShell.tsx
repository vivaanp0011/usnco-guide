"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

function mainWidthClass(pathname: string): string {
  if (pathname.startsWith("/lessons/") || pathname === "/usnco-2027") {
    return "max-w-[var(--lesson-measure)]";
  }
  if (
    pathname.startsWith("/practice") ||
    pathname.startsWith("/curriculum") ||
    pathname === "/study" ||
    pathname.startsWith("/study/") ||
    pathname === "/lessons"
  ) {
    return "max-w-6xl";
  }
  if (pathname === "/") return "max-w-6xl";
  return "max-w-5xl";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const width = mainWidthClass(pathname);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main
        className={`mx-auto w-full flex-1 scroll-pt-[var(--header-offset)] px-4 py-8 sm:px-6 lg:px-8 ${width}`}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}