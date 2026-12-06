"use client";

import { useEffect, useState } from "react";

const TEXT = "The USNCO Guide";

export function GlassHeroTitle() {
  const [count, setCount] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setCount(TEXT.length);
      return;
    }
    if (count >= TEXT.length) return;
    const delay = TEXT[count] === " " ? 40 : 72;
    const id = window.setTimeout(() => setCount((c) => c + 1), delay);
    return () => window.clearTimeout(id);
  }, [count, reduceMotion]);

  const visible = reduceMotion ? TEXT : TEXT.slice(0, count);

  return (
    <h1 className="hero-glass-title" aria-label={TEXT}>
      {visible.split("").map((char, i) => (
        <span
          key={`${i}-${char}`}
          className={`hero-glass-char ${char === " " ? "hero-glass-space" : ""}`}
          style={{ animationDelay: reduceMotion ? "0ms" : `${i * 55}ms` }}
          aria-hidden={char !== " " ? undefined : true}
        >
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
      {!reduceMotion && count < TEXT.length && (
        <span className="hero-glass-cursor" aria-hidden />
      )}
    </h1>
  );
}