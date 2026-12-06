"use client";

import { createContext, useContext, useEffect } from "react";

type Ctx = {
  resolved: "dark";
};

const ThemeContext = createContext<Ctx>({ resolved: "dark" });

/** Site is dark-only (monochrome). */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("dark");
    root.style.colorScheme = "dark";
    localStorage.setItem("usnco-guide-theme", "dark");
  }, []);

  return <ThemeContext.Provider value={{ resolved: "dark" }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}