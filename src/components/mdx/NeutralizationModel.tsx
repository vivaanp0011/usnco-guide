"use client";

import { useState } from "react";
import { strongAcidPH } from "@/lib/chemistry";
import { Model, Range } from "./Model";

export function NeutralizationModel() {
  const [volume, setVolume] = useState(9);
  const net = 0.01 * (10 - volume);
  const ph = strongAcidPH(net / (10 + volume));
  return (
    <Model title="Find the excess after mixing">
      <p>
        Start with 10.00 mL of 0.0100 M HCl. Add 0.0100 M NaOH at 25 °C. Predict the leftover ion
        before moving past 10.00 mL.
      </p>
      <div className="model-bars">
        {[
          ["H⁺", 10],
          ["OH⁻", volume],
        ].map(([ion, amount]) => (
          <div key={ion}>
            <span>{ion} added</span>
            <span className="drop-track">
              <span
                style={{
                  width: Number(amount) * 5 + "%",
                  background: ion === "OH⁻" ? "var(--other-curve)" : "var(--primary)",
                }}
              />
            </span>
            <span>{(Number(amount) * 0.01).toFixed(4)} mmol</span>
          </div>
        ))}
      </div>
      <Range
        label="NaOH volume"
        display={volume.toFixed(2) + " mL"}
        min={0}
        max={20}
        step={0.01}
        value={volume}
        onChange={setVolume}
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {[0, 9.99, 10, 10.01, 20].map((v) => (
          <button
            key={v}
            className="pill-btn"
            aria-pressed={v === volume}
            onClick={() => setVolume(v)}
          >
            {v.toFixed(2)} mL
          </button>
        ))}
      </div>
      <div aria-live="polite" className="model-readings">
        <span>pH {ph.toFixed(2)}</span>
        <span>
          {net === 0
            ? "Equivalence"
            : Math.abs(net).toFixed(4) + " mmol excess " + (net > 0 ? "H⁺" : "OH⁻")}
        </span>
      </div>
      <figcaption>
        Total volume is {(10 + volume).toFixed(2)} mL. The bars count what was added before
        reaction. The pH includes water autoionization and assumes ideal behavior.
      </figcaption>
    </Model>
  );
}
