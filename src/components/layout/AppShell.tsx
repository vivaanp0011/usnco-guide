"use client";

import { usePathname } from "next/navigation";
import { useProgress } from "@/components/ProgressProvider";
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
  const { storageError, dismissStorageError } = useProgress();
  const width = mainWidthClass(pathname);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      {storageError && (
        <div
          role="status"
          className="border-b border-border bg-muted px-5 py-2.5 text-ui-meta text-foreground sm:px-8"
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <span>
              Progress could not be saved in this browser (storage may be disabled or full). You
              can still export a JSON copy from the Progress page.
            </span>
            <button
              type="button"
              onClick={dismissStorageError}
              className="shrink-0 rounded-md border border-border px-2.5 py-1 text-xs text-foreground hover:border-foreground"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
      <main
        id="app-main-content"
        className={`mx-auto w-full flex-1 scroll-pt-[var(--header-offset)] px-5 py-10 sm:px-8 sm:py-14 ${width}`}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}