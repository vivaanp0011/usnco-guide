"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

function mainWidthClass(pathname: string): string {
  if (pathname.startsWith("/lessons/") || pathname === "/usnco-2027") {
    return "max-w-3xl";
  }
  return "max-w-6xl";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const width = mainWidthClass(pathname);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main
        className={`mx-auto w-full flex-1 scroll-pt-[var(--header-offset)] px-5 py-12 sm:px-8 sm:py-16 ${width}`}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}