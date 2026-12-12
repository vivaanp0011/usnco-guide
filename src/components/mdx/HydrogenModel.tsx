"use client";

import { useState } from "react";
import { hydrogenLine } from "@/lib/chemistry";
import { Model, Range } from "./Model";

export function HydrogenModel() {
  const [low, setLow] = useState(2);
  const [high, setHigh] = useState(3);
  const { ev, nm } = hydrogenLine(high, low);
  const y = (n: number) => 220 - 202 * (1 - 1 / (n * n));
  const tip = Math.min(8, (y(low) - y(high)) * 0.44);
  const color =
    nm < 380 || nm > 750
      ? "var(--muted-foreground)"
      : nm > 600
        ? "#de5555"
        : nm > 460
          ? "#178ab5"
          : "#8050ce";
  return (
    <Model title="Choose a hydrogen transition">
      <p>
        Set the initial and final energy levels for emission. The horizontal levels below use a
        linear energy scale. Watch the spacing as n grows.
      </p>
      <svg
        viewBox="0 0 376 254"
        className="plot"
        role="img"
        aria-label={
          "Hydrogen emits a " +
          nm.toFixed(1) +
          " nanometer photon on falling from level " +
          high +
          " to " +
          low
        }
      >
        <g stroke="var(--input)" fill="none">
          <path d="M35 18H259" strokeDasharray="4 4" />
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <path
              d={"M35 " + y(n) + "H259"}
              key={n}
              stroke={n === low || n === high ? "var(--primary)" : undefined}
              strokeWidth={n === low || n === high ? 2 : 1}
            />
          ))}
          <path d={"M146 " + y(high) + "V" + y(low)} stroke={color} strokeWidth="3" />
          <path
            d={
              "M" +
              (146 - tip) +
              " " +
              (y(low) - tip) +
              "l" +
              tip +
              " " +
              tip +
              " " +
              tip +
              " " +
              -tip
            }
            stroke={color}
            strokeWidth="2.6"
          />
        </g>
        <circle cx="146" cy={y(high)} r={Math.min(tip, 4.5)} fill="var(--primary)" />
        <text x="35" y="12">
          Ionization limit
        </text>
        <text x="270" y="26">
          n = 4–6
        </text>
        <text x="270" y={y(3) + 5}>
          n = 3
        </text>
        <text x="270" y={y(2) + 5}>
          n = 2
        </text>
        <text x="270" y={y(1) + 5}>
          n = 1
        </text>
        <text x="35" y="242">
          −13.6 eV
        </text>
        <text x="38" y="143" style={{ fill: "var(--primary)", fontSize: 16, fontWeight: 650 }}>
          {high} → {low}
        </text>
      </svg>
      <div className="model-readings" aria-live="polite">
        <span>{ev.toFixed(2)} eV</span>
        <span>
          {nm.toFixed(1)} nm · {nm < 380 ? "ultraviolet" : nm > 750 ? "infrared" : "visible"}
        </span>
      </div>
      <div className="model-inputs">
        <Range label="Initial level" min={low + 1} max={6} value={high} onChange={setHigh} />
        <Range
          label="Final level"
          min={1}
          max={3}
          value={low}
          onChange={(n) => {
            setLow(n);
            setHigh(Math.max(high, n + 1));
          }}
        />
      </div>
      <figcaption>
        The photon carries the energy difference. For a fixed final level, starting higher gives
        more energetic light with a shorter wavelength. Values use 13.6 eV and 1240 eV nm.
      </figcaption>
    </Model>
  );
}
