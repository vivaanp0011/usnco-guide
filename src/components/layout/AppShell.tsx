"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <SiteHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 lg:px-10">{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}