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
    return escapeHtml(text);
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPlainWithBold(text: string): string {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts
    .map((part) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return `<strong class="font-semibold">${escapeHtml(part.slice(2, -2))}</strong>`;
      }
      return escapeHtml(part);
    })
    .join("");
}

/**
 * MDX string props can double-escape LaTeX commands (e.g. \\mathrm, \\,).
 * Unescape only before command letters or LaTeX punctuation so legitimate
 * LaTeX line breaks (\\ followed by whitespace, newline, or [) stay intact.
 */
function normalizeMdxEscapes(input: string): string {
  return input.replace(/\\\\(?=[A-Za-z,;:!{}%_$&#])/g, "\\");
}

function renderMathInString(input: string): string {
  let out = normalizeMdxEscapes(input);
  const placeholders: string[] = [];
  const ph = (html: string) => {
    placeholders.push(html);
    return `\u0000M${placeholders.length - 1}\u0000`;
  };
  const block = /\$\$([\s\S]*?)\$\$/g;
  out = out.replace(block, (_, tex) => ph(renderSegment(tex.trim(), true)));
  const inline = /\$([^$\n]+?)\$/g;
  out = out.replace(inline, (_, tex) => ph(renderSegment(tex.trim(), false)));
  out = renderPlainWithBold(out);
  out = out.replace(/\u0000M(\d+)\u0000/g, (_, i) => placeholders[Number(i)]);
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