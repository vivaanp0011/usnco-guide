import type { PathId } from "@/lib/types";

function Orbitals() {
  return (
    <>
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={angle}
          cx="65"
          cy="56"
          rx="51"
          ry="18"
          transform={"rotate(" + (angle - 16) + " 65 56)"}
        />
      ))}
      <circle cx="65" cy="56" r="9" fill="var(--path-mid)" />
      <path d="M60 54q1-4 5-4" stroke="var(--path-soft)" strokeWidth="2" />
      <g fill="currentColor">
        <circle cx="33" cy="51" r="3.5" />
        <circle cx="82" cy="15" r="3.5" />
        <circle cx="99" cy="87" r="3.5" />
      </g>
    </>
  );
}

function Glassware() {
  return (
    <>
      <g transform="rotate(-12 45 54)">
        <path
          d="M24 27h40v5l-2 2v51q0 4-4 4H28q-4 0-4-4V34l-5-5q-1-2 5-2Z"
          fill="var(--path-soft)"
        />
        <path d="M24 54q8-6 19 0t19 0v31q0 4-4 4H28q-4 0-4-4Z" fill="var(--path-mid)" />
        <path d="M28 33h34M62 41h-9m9 7h-6m6 7h-9m9 7h-6m6 7h-9" />
        <path d="M30 41v35" stroke="white" opacity=".7" strokeWidth="3" />
      </g>
      <g transform="rotate(13 83 57)">
        <path d="M80 20v30L57 87q-4 7 4 7h46q7 0 3-7L89 50V20" fill="var(--path-soft)" />
        <rect x="76" y="15" width="17" height="6" rx="2" fill="var(--path-mid)" />
        <path d="M70 67q5-3 13 0t16 0l11 20q4 7-3 7H61q-8 0-4-7z" fill="var(--path-mid)" />
        <path d="M89 29h-4m4 7h-6m6 7h-4M68 79l-4 7" />
        <circle cx="83" cy="59" r="2" />
        <circle cx="92" cy="80" r="3" fill="var(--path-soft)" />
        <circle cx="79" cy="74" r="1.4" />
      </g>
    </>
  );
}

function Lattice() {
  const nodes = [
    [22, 43],
    [60, 20],
    [101, 36],
    [101, 75],
    [62, 94],
    [22, 80],
    [60, 58],
    [64, 37],
  ];
  return (
    <>
      <path d="M22 43l38-23 41 16v39L62 94 22 80zM22 43l38 15 41-22M60 58l2 36" strokeWidth="3.5" />
      <path d="M60 20l4 17-42 43m42-43 37 38" strokeDasharray="3 4" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={i === 7 ? 4 : 8}
            fill={i % 2 ? "var(--path-mid)" : "var(--path-soft)"}
          />
          {i !== 7 && (
            <path d={"M" + (x - 4) + " " + (y - 1) + "q1-3 4-3"} stroke="white" strokeWidth="2" />
          )}
        </g>
      ))}
    </>
  );
}

export function PathArt({ path }: { path: PathId }) {
  return (
    <svg
      className="path-art"
      viewBox="0 0 130 112"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="65" cy="56" r="47" fill="var(--path-mid)" stroke="none" opacity=".23" />
      <path d="M14 14v8m-4-4h8m93 48v9m-4.5-4.5h9M37 95v5m-2.5-2.5h5" strokeWidth="1.5" />
      {path === "foundations" ? <Orbitals /> : path === "local" ? <Glassware /> : <Lattice />}
    </svg>
  );
}
