"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChartNoAxesColumn, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Brand } from "./Brand";
import { SearchDialog } from "./SearchDialog";

const links = [
  ["/study", "Study paths"],
  ["/lessons", "Lessons"],
  ["/practice", "Practice"],
  ["/resources", "Resources"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const { resolved, toggleTheme } = useTheme();
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const label = resolved === "dark" ? "Switch to light theme" : "Switch to dark theme";

  useEffect(() => {
    setMobile(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobile(false);
        setSearch((open) => !open);
      } else if (e.key === "Escape" && mobile) {
        setMobile(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const active =
    pathname === "/curriculum"
      ? "/lessons"
      : pathname.startsWith("/quiz/")
        ? "/practice"
        : pathname === "/usnco-2027"
          ? "/resources"
          : "/" + pathname.split("/")[1];
  const nav = links.map(([href, text]) => (
    <Link
      href={href}
      key={href}
      aria-current={active === href ? "page" : undefined}
      onClick={() => setMobile(false)}
    >
      {text}
    </Link>
  ));

  return (
    <>
      <header
        className="site-header"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMobile(false);
        }}
      >
        <div className="site-width header-row">
          <Brand />
          <nav aria-label="Primary" className="main-nav">
            {nav}
          </nav>
          <div className="header-tools">
            <button
              className="search-trigger"
              onClick={() => {
                setMobile(false);
                setSearch(true);
              }}
              aria-label="Search lessons and problems"
              aria-keyshortcuts="Control+k Meta+k"
            >
              <Search size={17} aria-hidden />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button onClick={toggleTheme} className="icon-btn" aria-label={label} title={label}>
              {resolved === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <Link
              className="progress-nav"
              href="/progress"
              aria-current={active === "/progress" ? "page" : undefined}
            >
              <ChartNoAxesColumn size={17} strokeWidth={2.5} /> My progress
            </Link>
            <button
              className="icon-btn menu-toggle"
              ref={menuButton}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              aria-controls="mobile-nav"
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {mobile && (
          <nav id="mobile-nav" className="site-width mobile-nav" aria-label="Mobile">
            {nav}
            <Link href="/progress" onClick={() => setMobile(false)}>
              My progress
            </Link>
            <Link href="/diagnostic" onClick={() => setMobile(false)}>
              Take the diagnostic
            </Link>
          </nav>
        )}
      </header>
      {search && <SearchDialog dismiss={() => setSearch(false)} />}
    </>
  );
}
