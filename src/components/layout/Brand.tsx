import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="USNCO Guide home">
      <svg width="24" height="26" viewBox="0 0 24 26" aria-hidden fill="none" stroke="currentColor">
        <path d="M12 2l9.5 5.5v11L12 24l-9.5-5.5v-11z" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="4.6" strokeWidth="2" />
      </svg>
      <span>USNCO Guide</span>
    </Link>
  );
}
