"use client";

import { useState } from "react";
import { Model, Range } from "./Model";

export function GasModel() {
  const [temp, setTemp] = useState(300);
  const [volume, setVolume] = useState(12);
  const [inert, setInert] = useState(0.5);
  const p = (0.08206 * temp) / volume;
  const scale = 247 / 24;
  return (
    <Model title="What changes the partial pressure?">
      <p>
        There are 0.50 mol of nitrogen in an ideal gas mixture. Double the amount of helium without
        moving the piston. Predict which part of the pressure bar will grow.
      </p>
      <div className="model-inputs">
        <Range
          label="Helium"
          value={inert}
          min={0}
          max={1.5}
          step={0.1}
          display={inert.toFixed(1) + " mol"}
          onChange={setInert}
        />
        <Range
          label="Volume"
          min={6}
          max={24}
          value={volume}
          display={volume + " L"}
          onChange={setVolume}
        />
        <Range
          label="Temperature"
          min={200}
          max={500}
          step={10}
          value={temp}
          display={temp + " K"}
          onChange={setTemp}
        />
      </div>
      <svg className="plot" viewBox="0 0 360 133" aria-hidden>
        <g transform="translate(36 4)">
          <path d="M250 4H0V65H250" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect y="5" width={scale * volume} height="59" fill="var(--secondary)" />
          <path
            d={"M" + scale * volume + " 6v57m0-28H280"}
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
          />
          {Array.from({ length: 5 + Math.round(inert * 10) }, (_, i) => (
            <circle
              key={i}
              r="4"
              cx={(((i % 4) + 0.5) * volume * scale) / 4}
              cy={10 + Math.floor(i / 4) * 12}
              fill={i < 5 ? "var(--primary)" : "var(--other-curve)"}
            />
          ))}
        </g>
        <rect x="36" y="86" width="280" height="15" rx="3" fill="var(--muted)" />
        <rect x="36" y="86" width={10 * p} height="15" fill="var(--primary)" />
        <rect x={36 + 10 * p} y="86" width={20 * inert * p} height="15" fill="var(--other-curve)" />
        {[0, 4, 8, 12, 14].map((v) => (
          <text x={36 + 20 * v} y="120" textAnchor="middle" key={v}>
            {v}
          </text>
        ))}
        <text x="334" y="120">
          atm
        </text>
      </svg>
      <div className="model-readings" aria-live="polite">
        <span>N₂ {(0.5 * p).toFixed(2)} atm</span>
        <span>He {(inert * p).toFixed(2)} atm</span>
        <b>Total {((0.5 + inert) * p).toFixed(2)} atm</b>
      </div>
      <figcaption>
        Each dot represents 0.10 mol. At fixed temperature and volume, adding helium changes total
        pressure while nitrogen still contributes nRT/V.
      </figcaption>
    </Model>
  );
}
