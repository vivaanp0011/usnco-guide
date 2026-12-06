import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-24 text-center">
      <p className="font-mono text-xs text-muted-foreground">404</p>
      <h1 className="page-title mt-3 text-foreground">Page not found</h1>
      <p className="mt-4 text-prose text-muted-foreground">
        That link may be outdated or mistyped. Return home or open a study path to continue.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-sm bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Back to home
        </Link>
        <Link
          href="/study/foundations"
          className="inline-flex h-10 items-center rounded-sm border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
        >
          Foundations path
        </Link>
      </div>
    </div>
  );
}