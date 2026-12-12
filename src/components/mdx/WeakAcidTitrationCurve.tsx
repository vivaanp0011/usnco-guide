"use client";

import { useState } from "react";
import { titrationPH } from "@/lib/chemistry";
import { Model, Range } from "./Model";

const acids = [
  { name: "Formic", pKa: 3.75 },
  { name: "Acetic", pKa: 4.74 },
  { name: "Hypochlorous", pKa: 7.53 },
];

function region(v: number) {
  if (v === 0) return "Initial acid. Dissociation of HA sets the starting pH.";
  if (v === 12.5)
    return "Half-equivalence. Equal formal amounts of HA and A⁻ remain, so pH is close to pKₐ.";
  if (v === 25) return "Equivalence. The conjugate base reacts with water, raising pH above 7.";
  if (v > 25)
    return "Beyond equivalence. Extra NaOH supplies hydroxide. Include the total volume when calculating its concentration.";
  if (v < 2.5 || v > 22.5)
    return "Near the edge of the buffer range. Check that both forms are abundant before approximating their ratio.";
  return "Buffer region. Neutralization consumes HA and produces A⁻. The ratio of these forms controls the pH.";
}

export function WeakAcidTitrationCurve() {
  const [acid, setAcid] = useState(1);
  const [v, setV] = useState(12.5);
  const { pKa } = acids[acid];
  const x = (mL: number) => 37 + 8.75 * mL;
  const y = (pH: number) => 228 - 15 * pH;
  const ph = titrationPH(v, pKa);
  return (
    <Model title="Follow a weak acid titration">
      <p>
        Titrate 25.0 mL of 0.100 M acid with 0.100 M NaOH at 25 °C. Change the acid and look for the
        volume that stays fixed.
      </p>
      <div className="flex flex-wrap gap-2">
        {acids.map(({ name }, i) => (
          <button
            type="button"
            key={name}
            className="pill-btn"
            aria-pressed={i === acid}
            onClick={() => setAcid(i)}
          >
            {name} acid
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 412 282"
        className="plot"
        role="img"
        aria-label={
          "pH curve for " +
          acids[acid].name +
          " acid. Equivalence occurs at 25 mL and pH " +
          titrationPH(25, pKa).toFixed(2)
        }
      >
        <text x="5" y="13">
          pH
        </text>
        {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((t) => (
          <g key={t}>
            <line
              y1={y(t)}
              y2={y(t)}
              x1="37"
              x2="387"
              stroke={t === 7 ? "var(--muted-foreground)" : "var(--border)"}
              strokeDasharray={t === 7 ? "4 4" : undefined}
            />
            <text x="28" textAnchor="end" y={y(t) + 4}>
              {t}
            </text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((t) => (
          <text x={x(t)} key={t} textAnchor="middle" y="248">
            {t}
          </text>
        ))}
        <text x="212" y="273" textAnchor="middle">
          NaOH added (mL)
        </text>
        <path d="M37 18V228H387" fill="none" stroke="var(--input)" />
        {[12.5, 25].map((t) => (
          <line
            key={t}
            x1={x(t)}
            x2={x(t)}
            y1="18"
            y2="228"
            stroke="var(--other-curve)"
            strokeDasharray="4 3"
          />
        ))}
        <polyline
          stroke="var(--primary)"
          strokeWidth="2.8"
          fill="none"
          points={Array.from(
            { length: 401 },
            (_, i) => x(i / 10).toFixed(2) + "," + y(titrationPH(i / 10, pKa)).toFixed(2),
          ).join(" ")}
        />
        <circle
          cx={x(v)}
          cy={y(ph)}
          r="5.5"
          fill="var(--primary)"
          stroke="var(--card)"
          strokeWidth="1.8"
        />
      </svg>
      <div className="model-readings" aria-live="polite">
        <span>pH {ph.toFixed(2)}</span>
        <span>pKₐ {pKa.toFixed(2)}</span>
      </div>
      <Range
        label="NaOH added"
        min={0}
        max={40}
        step={0.1}
        display={v.toFixed(1) + " mL"}
        value={v}
        onChange={setV}
      />
      <div className="flex flex-wrap gap-2">
        {[0, 12.5, 24.9, 25, 25.1, 35].map((t) => (
          <button key={t} className="pill-btn" aria-pressed={v === t} onClick={() => setV(t)}>
            {t} mL
          </button>
        ))}
      </div>
      <figcaption>
        {region(v)} The curve uses charge balance, including water autoionization, with ideal
        concentrations.
      </figcaption>
    </Model>
  );
}
