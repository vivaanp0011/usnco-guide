"use client";

import { useState } from "react";
import { Model, Range } from "./Model";

const atoms = ["B", "C", "N", "O", "F", "Ne"];
export function OrbitalModel() {
  const [count, setCount] = useState(3);
  const unpaired = Math.min(count, 6 - count);
  return (
    <Model title="Fill the three 2p orbitals">
      <p>
        The 1s and 2s orbitals are full. Add one electron at a time to the 2p subshell of a neutral
        atom in its ground state.
      </p>
      <Range
        min={1}
        max={6}
        value={count}
        label="2p electrons"
        display={atoms[count - 1] + " · 2p" + "¹²³⁴⁵⁶"[count - 1]}
        onChange={setCount}
      />
      <div aria-hidden className="orbitals">
        {[-1, 0, 1].map((m, i) => (
          <div key={m}>
            <div>
              {count > i && "↑"}
              {count > i + 3 && "↓"}
            </div>
            {m > 0 ? "+1" : m}
          </div>
        ))}
      </div>
      <figcaption aria-live="polite">
        {unpaired} unpaired {unpaired === 1 ? "electron" : "electrons"}.{" "}
        {count <= 3
          ? "Each electron can occupy its own orbital."
          : "All three boxes are occupied, so additional electrons pair."}{" "}
        The labels give one possible ordering of mℓ.
      </figcaption>
    </Model>
  );
}
