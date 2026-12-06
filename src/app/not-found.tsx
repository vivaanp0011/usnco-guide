import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-prose text-muted-foreground">
        That link may be outdated or mistyped. Head back to the guide home, or pick a study path to
        continue.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-md border border-foreground bg-foreground px-5 text-sm font-medium text-background"
        >
          Home
        </Link>
        <Link
          href="/study/foundations"
          className="inline-flex h-10 items-center rounded-md border border-border px-5 text-sm font-medium hover:bg-muted"
        >
          Foundations path
        </Link>
        <Link href="/practice" className="link text-sm">
          Practice bank
        </Link>
      </div>
    </div>
  );
}