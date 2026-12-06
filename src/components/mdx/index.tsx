import type { MDXComponents } from "mdx/types";
import { UnderstandingCheck } from "./UnderstandingCheck";
import { WeakAcidTitrationCurve } from "./WeakAcidTitrationCurve";

const tableWrap = "my-8 overflow-x-auto border-y border-border";

export const mdxComponents: MDXComponents = {
  UnderstandingCheck,
  WeakAcidTitrationCurve,
  table: (props) => (
    <div className={tableWrap}>
      <table className="w-full min-w-[20rem] border-collapse text-sm tabular-nums" {...props} />
    </div>
  ),
  thead: (props) => <thead className="border-b border-border" {...props} />,
  th: (props) => (
    <th
      className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground first:pl-0"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-border px-3 py-2.5 align-top text-foreground/95 first:pl-0"
      {...props}
    />
  ),
  tr: (props) => <tr className="last:[&_td]:border-b-0" {...props} />,
  h2: (props) => (
    <h2
      className="section-heading mt-12 scroll-mt-[var(--header-offset)] border-b border-border pb-2.5 first:mt-0"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 font-[family-name:var(--font-display)] text-lg font-medium text-foreground"
      {...props}
    />
  ),
  p: (props) => <p className="my-4 leading-[1.8] text-foreground/95" {...props} />,
  ul: (props) => (
    <ul className="my-4 list-disc space-y-2 pl-5 text-foreground/95" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 list-decimal space-y-2 pl-5 text-foreground/95" {...props} />
  ),
  li: (props) => <li className="leading-[1.75]" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  a: (props) => <a className="link" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-7 border-y border-border py-4 font-[family-name:var(--font-display)] italic text-foreground/90 [&>p]:my-1"
      {...props}
    />
  ),
};