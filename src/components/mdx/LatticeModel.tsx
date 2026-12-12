"use client";

import { useState } from "react";
import { Model, Range } from "./Model";

const corners = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])));
const faces = [
  [0, 0, 1],
  [0, 0, -1],
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
];
const edges = corners.flatMap((a, i) =>
  corners
    .slice(i + 1)
    .filter((b) => a.filter((v, j) => v !== b[j]).length === 1)
    .map((b) => [a, b]),
);

export function LatticeModel() {
  const [angle, setAngle] = useState(33);
  const [mode, setMode] = useState(2);
  const phi = (angle * Math.PI) / 180;
  const points = [...corners, ...(mode === 2 ? faces : mode === 1 ? [[0, 0, 0]] : [])];
  function project([x, y, z]: number[]) {
    const depth = z * Math.cos(phi) + x * Math.sin(phi);
    return {
      x: 182 + 71 * (x * Math.cos(phi) - z * Math.sin(phi)),
      y: 144 + 71 * (0.9063 * y + 0.4226 * depth),
      z: 0.9063 * depth - 0.4226 * y,
    };
  }
  return (
    <Model title="Turn a cubic unit cell">
      <p>
        Switch the lattice and count the sites added to the eight corners. Rotate the view to see
        the sites hidden behind others.
      </p>
      <div className="flex flex-wrap gap-2">
        {["Simple cubic", "Body-centered", "Face-centered"].map((name, i) => (
          <button
            key={name}
            className="pill-btn"
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 364 286"
        className="plot"
        style={{ maxHeight: "18rem" }}
        role="img"
        aria-label={
          "Eight corners plus " +
          ["no additional sites", "one body center", "six face centers"][mode] +
          ". Spheres represent sites and are not drawn to scale."
        }
      >
        {edges.map(([a, b], i) => {
          const p = project(a),
            q = project(b);
          return (
            <line
              key={i}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke="currentColor"
              opacity={p.z + q.z < 0 ? 0.35 : 0.72}
              strokeDasharray={p.z + q.z < 0 ? "4 4" : undefined}
              strokeWidth="1.6"
            />
          );
        })}
        {points
          .map((xyz, i) => ({ ...project(xyz), i }))
          .sort((a, b) => a.z - b.z)
          .map(({ x, y, z, i }) => (
            <g key={i} opacity={0.79 + z * 0.1}>
              <circle
                cx={x}
                cy={y}
                r="13"
                fill={i < 8 ? "var(--primary)" : "var(--other-curve)"}
                stroke="var(--card)"
                strokeWidth="1.8"
              />
              <circle cx={x - 3.5} cy={y - 4} r="3.1" fill="white" opacity=".58" />
            </g>
          ))}
      </svg>
      <Range
        label="Viewing angle"
        value={angle}
        min={0}
        max={180}
        display={angle + "°"}
        onChange={setAngle}
      />
      <div className="model-readings" aria-live="polite">
        <span>8 corners × ⅛</span>
        <span>{["No other sites", "1 center × 1", "6 faces × ½"][mode]}</span>
        <span>{[1, 2, 4][mode]} per cell</span>
      </div>
      <figcaption>
        Spheres mark atomic centers and are smaller than the close-packed atoms. Each corner
        contributes one eighth.{" "}
        {
          [
            "There are no other sites in a simple cubic lattice.",
            "A site in the interior belongs to just this cell.",
            "Each face belongs to two cells, so its center contributes one half.",
          ][mode]
        }
      </figcaption>
    </Model>
  );
}
