import type { MDXComponents } from "mdx/types";
import { UnderstandingCheck } from "./UnderstandingCheck";

export const mdxComponents: MDXComponents = {
  UnderstandingCheck,
  h2: (props) => (
    <h2
      className="mt-10 scroll-mt-24 border-b border-neutral-200 pb-2 text-xl font-semibold text-neutral-900 first:mt-0"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-6 text-lg font-semibold text-neutral-900" {...props} />
  ),
  p: (props) => <p className="my-4 leading-7 text-neutral-800" {...props} />,
  ul: (props) => (
    <ul className="my-4 list-disc space-y-2 pl-6 text-neutral-800" {...props} />
  ),
  ol: (props) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 text-neutral-800" {...props} />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  strong: (props) => <strong className="font-semibold text-neutral-900" {...props} />,
  a: (props) => (
    <a className="text-accent underline-offset-2 hover:underline" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-4 border-l-4 border-accent/40 bg-neutral-50 py-2 pl-4 text-neutral-800"
      {...props}
    />
  ),
};