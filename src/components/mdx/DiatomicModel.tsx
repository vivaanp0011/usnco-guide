"use client";

import { useState } from "react";
import { oxygenIon } from "@/lib/chemistry";
import { Model } from "./Model";
import { ElectronLevel } from "./ElectronLevel";

const species = ["O₂²⁺", "O₂⁺", "O₂", "O₂⁻", "O₂²⁻"];
export function DiatomicModel() {
  const [index, setIndex] = useState(2);
  const { piStar, unpaired, order } = oxygenIon(2 - index);
  return (
    <Model title="Add an electron to oxygen">
      <p>
        Follow the family from left to right. Each click one place to the right adds one electron.
        The two π* orbitals have the same energy.
      </p>
      <div className="flex flex-wrap gap-2">
        {species.map((s, i) => (
          <button
            className="pill-btn"
            key={s}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="levels">
        <ElectronLevel name="σ* 2p" boxes={[0]} />
        <ElectronLevel name="π* 2p" boxes={piStar} />
        <ElectronLevel name="π 2p" boxes={[2, 2]} />
        <ElectronLevel name="σ 2p" boxes={[2]} />
        <ElectronLevel name="σ* 2s" boxes={[2]} />
        <ElectronLevel name="σ 2s" boxes={[2]} />
      </div>
      <div className="model-readings" aria-live="polite">
        <span>{index + 10} valence electrons</span>
        <span>Bond order {order}</span>
        <span>{unpaired} unpaired</span>
      </div>
      <figcaption>
        Energy increases upward. The vertical spacing is schematic. {species[index]} has {index}{" "}
        electrons in π* and is {unpaired ? "paramagnetic" : "diamagnetic"} in this model.
      </figcaption>
    </Model>
  );
}
