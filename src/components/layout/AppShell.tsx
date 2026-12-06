"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { SiteHeader } from "./SiteHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white lg:flex-row">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <SiteHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 lg:max-w-4xl lg:px-8">
          {children}
        </main>
        <footer className="border-t border-neutral-200 px-4 py-6 text-center text-xs text-neutral-500 lg:px-8">
          Independent educational resource. Not affiliated with or endorsed by the American
          Chemical Society.
        </footer>
      </div>
    </div>
  );
}