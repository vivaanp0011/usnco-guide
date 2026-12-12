"use client";

import { useState } from "react";
import { octahedral } from "@/lib/chemistry";
import { Model, Range } from "./Model";
import { ElectronLevel } from "./ElectronLevel";

export function CrystalFieldModel() {
  const [d, setD] = useState(6);
  const [strong, setStrong] = useState(false);
  const { t2g, eg, unpaired } = octahedral(d, strong);
  return (
    <Model title="Change the octahedral splitting">
      <p>
        Hold the metal’s d count fixed. Predict whether a larger energy gap will move electrons from
        the upper pair of orbitals to the lower three.
      </p>
      <Range label="d electrons" value={d} min={0} max={10} onChange={setD} />
      <div className="flex flex-wrap gap-2">
        <button className="pill-btn" aria-pressed={!strong} onClick={() => setStrong(false)}>
          Weak field
        </button>
        <button className="pill-btn" aria-pressed={strong} onClick={() => setStrong(true)}>
          Strong field
        </button>
      </div>
      <div className="levels" style={{ rowGap: strong ? "4.6rem" : "1.6rem" }}>
        <ElectronLevel name="eɡ" boxes={eg} />
        <ElectronLevel name="t₂ɡ" boxes={t2g} />
      </div>
      <div className="model-readings" aria-live="polite">
        <span>{unpaired} unpaired</span>
        <span>{unpaired ? "Paramagnetic" : "Diamagnetic"}</span>
      </div>
      <figcaption>
        {d >= 4 && d <= 7
          ? strong
            ? "The gap is large enough to favor pairing in the lower set."
            : "The gap is small enough to put one electron in each available orbital before pairing."
          : "For this electron count, changing the field strength leaves the number of unpaired electrons unchanged."}{" "}
        The two rows represent the five d orbitals of a single ideal octahedral site.
      </figcaption>
    </Model>
  );
}
