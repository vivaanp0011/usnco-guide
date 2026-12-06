import type { MDXComponents } from "mdx/types";
import { UnderstandingCheck } from "./UnderstandingCheck";

export const mdxComponents: MDXComponents = {
  UnderstandingCheck,
  h2: (props) => (
    <h2
      className="mt-10 scroll-mt-28 border-b border-border pb-2 text-xl font-semibold text-foreground first:mt-0"
      {...props}
    />
  ),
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