import type { MDXComponents } from "mdx/types";
import { UnderstandingCheck } from "./UnderstandingCheck";
import { WeakAcidTitrationCurve } from "./WeakAcidTitrationCurve";

const tableWrap =
  "my-6 overflow-x-auto rounded-md border border-border";

export const mdxComponents: MDXComponents = {
  UnderstandingCheck,
  WeakAcidTitrationCurve,
  table: (props) => (
    <div className={tableWrap}>
      <table className="w-full min-w-[20rem] border-collapse text-sm" {...props} />
    </div>
  ),
  thead: (props) => <thead className="bg-muted/70" {...props} />,
  th: (props) => (
    <th
      className="border-b border-border px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-foreground"
      {...props}
    />
  ),
  td: (props) => <td className="border-b border-border px-3 py-2 align-top text-foreground/95" {...props} />,
  tr: (props) => <tr className="even:bg-muted/30" {...props} />,
  h2: (props) => {
    const text =
      typeof props.children === "string"
        ? props.children
        : Array.isArray(props.children)
          ? props.children.join("")
          : "";
    const worked = String(text).toLowerCase().includes("worked example");
    const mistakes = String(text).toLowerCase().includes("common mistakes");
    return (
      <h2
        className={
          worked
            ? "subheading mt-10 border-b border-border pb-2 first:mt-0 lesson-worked-block"
            : mistakes
              ? "subheading mt-10 border-b border-border pb-2 first:mt-0"
              : "section-heading mt-10 scroll-mt-[var(--header-offset)] border-b border-border pb-2 first:mt-0"
        }
        {...props}
      />
    );
  },
  h3: (props) => (
    <h3 className="mt-6 text-lg font-semibold text-foreground" {...props} />
  ),
  p: (props) => <p className="my-4 leading-7 text-foreground/95" {...props} />,
  ul: (props) => (
    <ul className="my-4 list-disc space-y-2 pl-6 text-foreground/95" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 text-foreground/95" {...props} />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  a: (props) => <a className="link hover:underline" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-4 border-l-4 border-primary/40 bg-muted/60 py-2 pl-4 text-foreground/90"
      {...props}
    />
  ),
};