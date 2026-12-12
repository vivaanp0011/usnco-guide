"use client";

import { useState } from "react";
import { Model, Range } from "./Model";

export function BarrierModel() {
  const [change, setChange] = useState(-30);
  const [peak, setPeak] = useState(70);
  const [catalyst, setCatalyst] = useState(false);
  const y = (n: number) => 166 - 1.2 * n;
  const current = catalyst ? peak - 20 : peak;
  function path(height: number) {
    return (
      "M45 " +
      y(0) +
      "H80C130 " +
      y(0) +
      " 132 " +
      y(height) +
      " 201 " +
      y(height) +
      "S280 " +
      y(change) +
      " 335 " +
      y(change) +
      "H367"
    );
  }
  return (
    <Model title="Follow a reaction in either direction">
      <p>
        Set the enthalpies of a transition state and the products relative to the reactants. Switch
        to a lower barrier and compare the gaps.
      </p>
      <svg
        viewBox="0 0 396 277"
        className="plot"
        role="img"
        aria-label={
          "Enthalpy profile. Reactants at zero, transition state at " +
          current +
          " and products at " +
          change +
          " kJ/mol."
        }
      >
        <text x="12" y="15">
          Relative enthalpy (kJ/mol)
        </text>
        {[-40, -20, 0, 20, 40, 60, 80, 100].map((t) => (
          <g key={t}>
            <text x="32" y={y(t) + 4} textAnchor="end">
              {t}
            </text>
            <path d={"M41 " + y(t) + "H375"} stroke="var(--border)" />
          </g>
        ))}
        <path d="M41 27V240H375" fill="none" stroke="currentColor" />
        {catalyst && (
          <path
            d={path(peak)}
            stroke="var(--muted-foreground)"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            fill="none"
          />
        )}
        <path d={path(current)} stroke="var(--primary)" strokeWidth="3" fill="none" />
        <circle cx="201" cy={y(current)} r="4" fill="var(--primary)" />
        <text x="201" y={y(current) - 9} textAnchor="middle">
          {current}
        </text>
        <text x="50" y={y(0) + 21}>
          Reactants
        </text>
        <text x="363" y={y(change) - 10} textAnchor="end">
          Products
        </text>
        <text x="208" y="266" textAnchor="middle">
          Reaction coordinate →
        </text>
      </svg>
      <div aria-live="polite" className="model-readings">
        <span>Forward {current} kJ/mol</span>
        <span>Reverse {current - change} kJ/mol</span>
      </div>
      <div className="model-inputs">
        <Range
          label="Peak"
          min={60}
          max={100}
          step={5}
          value={peak}
          display={peak + " kJ/mol"}
          onChange={setPeak}
        />
        <Range
          label="ΔH"
          min={-40}
          max={30}
          step={5}
          value={change}
          display={change + " kJ/mol"}
          onChange={setChange}
        />
      </div>
      <button className="pill-btn" aria-pressed={catalyst} onClick={() => setCatalyst(!catalyst)}>
        Lower peak by 20 kJ/mol
      </button>
      <figcaption>
        The forward barrier minus the reverse barrier is {change} kJ/mol. This schematic compares
        two single-peak paths. A real catalyst can introduce multiple steps and intermediates.
      </figcaption>
    </Model>
  );
}
