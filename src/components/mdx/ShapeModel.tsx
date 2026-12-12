"use client";

import { useState } from "react";
import { Model } from "./Model";

const shapes = [
  [
    "CH₄",
    "Tetrahedral",
    "Four identical C–H bond dipoles cancel in three dimensions. The H–C–H angle is about 109.5°.",
  ],
  [
    "NH₃",
    "Trigonal pyramidal",
    "Three N–H bonds point toward nitrogen. Their components along the symmetry axis add, giving a net dipole. The H–N–H angle is about 107°.",
  ],
  [
    "H₂O",
    "Bent",
    "Two lone pairs leave two O–H bonds. The bond dipoles have a nonzero sum toward oxygen. The H–O–H angle is about 104.5°.",
  ],
];
const ends = [
  [146, 25],
  [219, 132],
  [143, 166],
  [61, 130],
];
export function ShapeModel() {
  const [index, set] = useState(0);
  return (
    <Model title="Four electron domains, three shapes">
      <div className="flex flex-wrap gap-2">
        {shapes.map(([name], i) => (
          <button
            key={name}
            className="pill-btn"
            aria-pressed={i === index}
            type="button"
            onClick={() => set(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <svg className="plot max-h-60" aria-hidden viewBox="0 0 290 200">
        {ends.map(([x, y], i) =>
          i < index ? (
            <g key={i} fill="var(--primary)">
              <ellipse cx={x} cy={y} rx="22" ry="16" opacity=".14" />
              <circle cx={x - 6} cy={y} r="4" />
              <circle cx={x + 6} cy={y} r="4" />
            </g>
          ) : (
            <g key={i}>
              {i === 2 ? (
                <path d="M146 98L134 165H152Z" fill="var(--muted-foreground)" />
              ) : (
                <line
                  x1="146"
                  y1="98"
                  x2={x}
                  y2={y}
                  stroke="var(--muted-foreground)"
                  strokeWidth="3"
                  strokeDasharray={i === 1 ? "3 4" : undefined}
                />
              )}
              <circle cx={x} cy={y} r="16" stroke="var(--input)" fill="var(--card)" />
              <text x={x} y={y + 5} textAnchor="middle">
                H
              </text>
            </g>
          ),
        )}
        <circle cx="146" cy="98" r="21" fill="var(--primary)" />
        <text
          x="146"
          y="104"
          textAnchor="middle"
          style={{ fill: "var(--primary-foreground)", fontSize: 18, fontWeight: 700 }}
        >
          {"CNO"[index]}
        </text>
      </svg>
      <figcaption aria-live="polite">
        <strong>{shapes[index][1]}.</strong> {shapes[index][2]} A wedge points toward you, a dashed
        bond points away, and each pair of dots represents a lone pair.
      </figcaption>
    </Model>
  );
}
