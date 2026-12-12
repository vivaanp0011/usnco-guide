"use client";

import { useState } from "react";
import { Model } from "./Model";

const paths = [
  [
    "Low pressure",
    "Solid → gas",
    "Below the triple-point pressure, the horizontal path crosses only the sublimation curve. No stable liquid appears.",
  ],
  [
    "Intermediate pressure",
    "Solid → liquid → gas",
    "The path crosses the melting line first, then the vaporization curve. At each boundary the two neighboring phases can coexist.",
  ],
  [
    "High pressure",
    "Solid → liquid → supercritical fluid",
    "Above the critical pressure, warming the liquid past the critical temperature gives a continuous transition. There is no boiling boundary here.",
  ],
] as const;

export function PhaseMap() {
  const [j, set] = useState(1);
  const y = [188, 115, 43][j];
  return (
    <Model title="Trace a heating path">
      <p>Choose a pressure. Follow the dashed line from left to right as temperature rises.</p>
      <div className="flex flex-wrap gap-2">
        {paths.map(([label], i) => (
          <button
            key={label}
            className="pill-btn"
            type="button"
            aria-pressed={i === j}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <svg
        className="plot"
        viewBox="0 0 390 248"
        role="img"
        aria-label="A schematic pressure versus temperature diagram for an ordinary substance with a positive melting slope."
      >
        <path d="M38 213Q104 200 140 158L175 24H38Z" fill="var(--secondary)" />
        <path d="M140 158Q235 143 286 70V24H175Z" fill="var(--other-curve)" opacity=".11" />
        <path
          d="M38 213Q104 200 140 158L175 24M140 158Q235 143 286 70"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path d="M38 24V213H375" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5" />
        <text x="88" y="95">
          Solid
        </text>
        <text x="181" y="91">
          Liquid
        </text>
        <text x="296" y="168">
          Gas
        </text>
        <circle cx="140" cy="158" r="4" fill="currentColor" />
        <text x="148" y="173">
          Triple point
        </text>
        <circle cx="286" cy="70" r="4" fill="currentColor" />
        <text x="291" y="63">
          Critical point
        </text>
        <text transform="translate(19 162) rotate(-90)">Pressure</text>
        <text x="147" y="236">
          Temperature
        </text>
        <path
          d={"M43 " + y + "H364"}
          stroke="var(--primary)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path d={"M362 " + (y - 5) + "l10 5-10 5Z"} fill="var(--primary)" />
      </svg>
      <figcaption aria-live="polite">
        <strong>{paths[j][1]}.</strong> {paths[j][2]} The axes are schematic.
      </figcaption>
    </Model>
  );
}
