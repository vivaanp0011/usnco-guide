"use client";

import { useState } from "react";
import { reversiblePair } from "@/lib/chemistry";
import { Model, Range } from "./Model";
import { TimePlot } from "./TimePlot";

export function EquilibriumModel() {
  const [initial, setInitial] = useState(0);
  const [k, setK] = useState(4);
  const [time, setTime] = useState(2);
  const [rate, setRate] = useState(false);
  const [fast, setFast] = useState(false);
  const at = (t: number) => reversiblePair(initial, k, t, fast ? 3 : 1);
  const state = at(time);
  const curves = rate
    ? [
        { label: "Forward", value: (t: number) => at(t).forward },
        { label: "Reverse", value: (t: number) => at(t).reverse },
      ]
    : [
        { label: "[A]", value: (t: number) => at(t).a },
        { label: "[B]", value: (t: number) => at(t).b },
      ];
  return (
    <Model title="Watch A and B approach equilibrium">
      <p>
        Start with a total of 1.00 M. Switch from concentrations to rates. Which two lines meet?
      </p>
      <div className="model-inputs">
        <Range
          label="Initial [B]"
          value={initial}
          min={0}
          max={1}
          step={0.05}
          display={initial.toFixed(2) + " M"}
          onChange={setInitial}
        />
        <Range label="K" value={k} min={1} max={5} onChange={setK} />
      </div>
      <div className="flex gap-2 flex-wrap items-center">
        <button className="pill-btn" aria-pressed={!rate} onClick={() => setRate(false)}>
          Concentrations
        </button>
        <button className="pill-btn" aria-pressed={rate} onClick={() => setRate(true)}>
          Rates
        </button>
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            className="size-4 accent-primary"
            type="checkbox"
            checked={fast}
            onChange={(e) => setFast(e.target.checked)}
          />{" "}
          Catalyst ×3
        </label>
      </div>
      <TimePlot
        time={time}
        max={12}
        peak={rate ? Math.max(0.2, at(0).forward, at(0).reverse) : 1}
        yTitle={rate ? "Rate (M/s)" : "Concentration (M)"}
        xTitle="Time (s)"
        curves={curves}
      />
      <div className="model-readings" aria-live="polite">
        {curves.map((c) => (
          <span key={c.label}>
            {c.label} {c.value(time).toFixed(3)} {rate ? "M/s" : "M"}
          </span>
        ))}
      </div>
      <Range
        label="Time"
        min={0}
        max={12}
        value={time}
        step={0.1}
        display={time.toFixed(1) + " s"}
        onChange={setTime}
      />
      <figcaption>
        At equilibrium [B] approaches {(k / (1 + k)).toFixed(3)} M. Both rates approach{" "}
        {(state.reverse + (state.forward - state.reverse) / (1 + k)).toFixed(3)} M/s. The catalyst
        multiplies both rate constants by three. It leaves their ratio unchanged.
      </figcaption>
    </Model>
  );
}
