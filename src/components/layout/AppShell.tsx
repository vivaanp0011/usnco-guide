"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-black lg:flex-row">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <SiteHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 lg:max-w-4xl lg:px-8">
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}