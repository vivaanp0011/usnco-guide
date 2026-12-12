"use client";

import { useState } from "react";
import { Model } from "./Model";

// Clockwise around the cross, starting at the top. In a Fischer projection,
// horizontal arms point toward the reader and vertical arms point away.
const initial = [2, 4, 3, 1];
const names = ["", "OH", "CO₂H", "CH₃", "H"];
function configuration(order: number[]) {
  const trace = order.filter((v) => v !== 4);
  const clockwise = trace[(trace.indexOf(1) + 1) % 3] === 2;
  const toward = order.indexOf(4) % 2 === 1;
  return clockwise !== toward ? "R" : "S";
}

export function FischerModel() {
  const [order, setOrder] = useState(initial);
  const [t, r, b, l] = order;
  const clockwise = order.filter((x) => x !== 4);
  const toward = order.indexOf(4) % 2 === 1;
  const result = configuration(order);
  const direction =
    clockwise[(clockwise.indexOf(1) + 1) % 3] === 2 ? "clockwise" : "counterclockwise";
  return (
    <Model title="Turn a Fischer projection">
      <p>
        Lactic acid has one stereocenter. Numbers show priorities. Rotate the drawing or swap two
        groups. Predict the new configuration before each move.
      </p>
      <svg
        className="plot"
        viewBox="0 0 376 233"
        role="img"
        aria-label={
          "Fischer projection. From the top clockwise, " +
          order.map((i) => names[i]).join(", ") +
          ". Configuration " +
          result
        }
      >
        <path
          d="M188 49V183M105 116H271"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="188" cy="116" r="5.2" fill="var(--primary)" />
        {[
          [188, 29],
          [306, 123],
          [188, 210],
          [63, 123],
        ].map(([x, y], i) => (
          <g key={i}>
            <text
              x={x}
              y={y}
              textAnchor="middle"
              style={{ fontSize: 20, fontWeight: 620, fill: "var(--foreground)" }}
            >
              {names[order[i]]}
            </text>
            <circle
              cx={x + (i % 2 ? 0 : 53)}
              cy={y + (i % 2 ? -35 : -7)}
              r="12"
              fill="var(--secondary)"
              stroke="var(--primary)"
            />
            <text
              x={x + (i % 2 ? 0 : 53)}
              y={y + (i % 2 ? -30 : -2)}
              textAnchor="middle"
              style={{ fontSize: 14, fontWeight: 650, fill: "var(--primary)" }}
            >
              {order[i]}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex flex-wrap gap-2">
        <button className="pill-btn" onClick={() => setOrder([b, l, t, r])}>
          Rotate 180°
        </button>
        <button className="pill-btn" onClick={() => setOrder([l, t, r, b])}>
          Rotate 90°
        </button>
        <button className="pill-btn" onClick={() => setOrder([t, l, b, r])}>
          Swap left and right
        </button>
        <button className="pill-btn" onClick={() => setOrder(initial)}>
          Reset
        </button>
      </div>
      <figcaption aria-live="polite">
        1 → 2 → 3 runs {direction}. H points{" "}
        {toward ? "toward you, so reverse the reading" : "away, so keep the reading"}. This drawing
        represents <strong>{result}</strong>,{" "}
        {result === "S"
          ? "the original configuration."
          : "the mirror image of the starting molecule."}
      </figcaption>
    </Model>
  );
}
