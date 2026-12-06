"use client";

import katex from "katex";
import { useMemo } from "react";

function renderSegment(text: string, displayMode: boolean): string {
  try {
    return katex.renderToString(text, {
      displayMode,
      throwOnError: false,
      strict: "ignore",
      trust: false,
    });
  } catch {
    return text;
  }
}

function renderMathInString(input: string): string {
  let out = input;
  const block = /\$\$([\s\S]*?)\$\$/g;
  out = out.replace(block, (_, tex) => renderSegment(tex.trim(), true));
  const inline = /\$([^$\n]+?)\$/g;
  out = out.replace(inline, (_, tex) => renderSegment(tex.trim(), false));
  return out;
}

type Props = {
  children: string;
  inline?: boolean;
  className?: string;
};

export function MathText({ children, inline, className }: Props) {
  const html = useMemo(() => renderMathInString(children), [children]);
  if (inline) {
    return (
      <span
        className={className ?? "math-inline"}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <div
      className={className ?? "prose-math space-y-3"}
      dangerouslySetInnerHTML={{ __html: html.replace(/\n/g, "<br/>") }}
    />
  );
}