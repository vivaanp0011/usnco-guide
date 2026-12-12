"use client";

import { useState } from "react";
import { Repeat2 } from "lucide-react";
import { chairSite } from "@/lib/chemistry";
import { Model } from "./Model";

const elevation = 0.4;
function project(x: number, y: number, z: number) {
  return { x: 198 + 87 * x, y: 138 + 87 * (Math.sin(elevation) * y - Math.cos(elevation) * z) };
}

export function ChairModel() {
  const [second, setSecond] = useState(2);
  const [cis, setCis] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const points = Array.from({ length: 6 }, (_, i) => {
    const up = i === 0 || cis;
    const { x, y, z, axial, dx, dy, dz } = chairSite(i, flipped, up);
    return {
      i,
      up,
      axial,
      attached: i === 0 || i === second - 1,
      at: project(x, y, z),
      bond: project(x + 0.62 * dx, y + 0.62 * dy, z + 0.62 * dz),
      label: project(x + 0.88 * dx, y + 0.88 * dy, z + 0.88 * dz),
    };
  });
  const substituents = points.filter((p) => p.attached);
  const count = substituents.filter((p) => p.axial).length;
  const summary = substituents.map(
    (p) =>
      "C" + (p.i + 1) + " · " + (p.up ? "up" : "down") + " · " + (p.axial ? "axial" : "equatorial"),
  );
  return (
    <Model title="Flip a cyclohexane chair">
      <p>
        Each Me stands for a methyl group. Carbon 1 carries an up group. Choose where to put the
        other one and predict which chair has fewer axial groups.
      </p>
      <div className="flex flex-wrap justify-between gap-2">
        <div role="group" aria-label="Substituted carbons" className="flex flex-wrap gap-1">
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              className="pill-btn"
              aria-pressed={second === n}
              onClick={() => setSecond(n)}
            >
              1,{n}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Relative configuration" className="flex gap-1">
          <button className="pill-btn" aria-pressed={cis} onClick={() => setCis(true)}>
            cis
          </button>
          <button className="pill-btn" aria-pressed={!cis} onClick={() => setCis(false)}>
            trans
          </button>
        </div>
      </div>
      <svg
        viewBox="0 0 396 276"
        role="img"
        className="plot"
        aria-label={
          "Chair of " +
          (cis ? "cis" : "trans") +
          "-1," +
          second +
          "-dimethylcyclohexane. " +
          summary.join(". ")
        }
      >
        {points.map(({ i, at }) => {
          const neighbor = points[(i + 1) % 6].at;
          return (
            <line
              key={i}
              x1={at.x}
              y1={at.y}
              x2={neighbor.x}
              y2={neighbor.y}
              stroke="currentColor"
              strokeWidth={i < 3 ? 4 : 2.2}
            />
          );
        })}
        {substituents.map(({ i, at, bond, label, up }) => (
          <g key={i}>
            <line
              x1={at.x}
              y1={at.y}
              x2={bond.x}
              y2={bond.y}
              stroke="var(--primary)"
              strokeWidth={3}
            />
            <text
              x={label.x}
              y={label.y + 5}
              textAnchor="middle"
              style={{ fill: "var(--primary)", fontWeight: 720, fontSize: 17 }}
            >
              Me{up ? "↑" : "↓"}
            </text>
          </g>
        ))}
        {points.map(({ i, attached, at }) => (
          <g key={i}>
            <circle
              cx={at.x}
              cy={at.y}
              r={11.8}
              fill={attached ? "var(--secondary)" : "var(--card)"}
              stroke={attached ? "var(--primary)" : "currentColor"}
              strokeWidth={1.7}
            />
            <text
              x={at.x}
              y={at.y + 5}
              textAnchor="middle"
              style={{ fill: "var(--foreground)", fontWeight: 600, fontSize: 14 }}
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <div className="text-ui font-medium" aria-live="polite">
          {summary.map((v) => (
            <div key={v}>{v}</div>
          ))}
        </div>
        <button className="action" onClick={() => setFlipped(!flipped)}>
          <Repeat2 size={16} />
          Flip chair
        </button>
      </div>
      <figcaption aria-live="polite">
        {count === 0
          ? "Both methyl groups are equatorial. This is the favored chair."
          : count === 2
            ? "Both groups are axial. Flipping the ring will relieve two sets of 1,3-diaxial interactions."
            : "One group is axial and one is equatorial. With identical groups, the two chairs have equal energy by symmetry."}{" "}
        The arrows indicate ring faces. The thicker bonds are closer to you.
      </figcaption>
    </Model>
  );
}
