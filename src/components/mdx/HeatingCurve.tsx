"use client";

import { useState } from "react";
import { heatingState } from "@/lib/chemistry";
import { Model, Range } from "./Model";

export function HeatingCurve() {
  const [q, setQ] = useState(5);
  const { temperature, liquid } = heatingState(q);
  const x = (v: number) => 48 + v * 27;
  const y = (t: number) => 214 - (t - 240) * 1.55;
  return (
    <Model title="Follow the energy through melting">
      <p>
        One mole of solid starts at 250 K. Supply heat at constant pressure. Predict how much energy
        it will take to melt half of the sample.
      </p>
      <svg
        className="plot"
        viewBox="0 0 395 264"
        role="img"
        aria-label={
          "Heating curve with a melting plateau between 2 and 8 kJ. At " +
          q +
          " kJ the temperature is " +
          temperature.toFixed(1) +
          " K."
        }
      >
        <text x="11" y="16">
          Temperature (K)
        </text>
        {[250, 275, 300, 325, 350].map((t) => (
          <g key={t}>
            <path d={"M48 " + y(t) + "H366"} stroke="var(--border)" />
            <text textAnchor="end" x="40" y={y(t) + 4}>
              {t}
            </text>
          </g>
        ))}
        <path d="M48 27V214H367" stroke="currentColor" fill="none" />
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <text key={v} x={x(v)} y={231} textAnchor="middle">
            {v}
          </text>
        ))}
        <text x="202" y="256" textAnchor="middle">
          Heat supplied (kJ)
        </text>
        <path
          d={"M48 " + y(250) + "L" + x(2) + " " + y(300) + "H" + x(8) + "L" + x(11) + " " + y(350)}
          stroke="var(--primary)"
          strokeWidth={3}
          fill="none"
        />
        <path
          d={"M" + x(q) + " " + y(temperature) + "V214"}
          stroke="var(--other-curve)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <circle
          cx={x(q)}
          cy={y(temperature)}
          r={5}
          fill="var(--other-curve)"
          stroke="var(--card)"
          strokeWidth={1.5}
        />
        <text x={x(5)} y={y(300) - 13} textAnchor="middle">
          Melting
        </text>
      </svg>
      <div className="model-readings" aria-live="polite">
        <span>{temperature.toFixed(1)} K</span>
        <span>{Math.round(100 * liquid)}% liquid</span>
      </div>
      <Range
        value={q}
        label="Heat supplied"
        display={q.toFixed(1) + " kJ"}
        min={0}
        max={11}
        step={0.1}
        onChange={setQ}
      />
      <div className="flex flex-wrap gap-2">
        {[0, 2, 5, 8, 11].map((v) => (
          <button key={v} className="pill-btn" onClick={() => setQ(v)} aria-pressed={v === q}>
            {v} kJ
          </button>
        ))}
      </div>
      <figcaption>
        {q < 2
          ? "The solid warms by 25 K per kJ."
          : q <= 8
            ? "The temperature stays at 300 K while the liquid fraction rises. " +
              (q - 2).toFixed(1) +
              " of the 6.0 kJ of fusion energy has been supplied."
            : "All the solid has melted. The higher heat capacity of the liquid gives the final line its gentler slope."}
      </figcaption>
    </Model>
  );
}
