import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="USNCO Guide home">
      <svg width="35" height="37" viewBox="0 0 36 38" aria-hidden fill="none">
        <g stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5h12m-9 0v12L5 31c-1 2 0 4 3 4h20c3 0 4-2 3-4L21 17V5" />
          <path d="M11 24q3-3 7 0t8 0" />
        </g>
        <path d="M11 24q3-3 7 0t8 0l5 9H5z" fill="currentColor" />
        <circle cx="15" cy="28" r="1.6" fill="var(--card)" />
        <circle cx="20" cy="31" r="1.1" fill="var(--card)" />
        <circle cx="26.5" cy="13" r="2" fill="currentColor" />
        <circle cx="31" cy="7" r="1.45" fill="currentColor" />
      </svg>
      <span>
        USNCO <span>Guide</span>
      </span>
    </Link>
  );
}
