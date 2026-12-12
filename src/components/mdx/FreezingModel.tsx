"use client";

import { useState } from "react";
import { Model, Range } from "./Model";

const solutes = [
  ["Glucose", 180.2, 1],
  ["Urea", 60.06, 1],
  ["NaCl", 58.44, 2],
  ["CaCl₂", 110.98, 3],
] as const;

export function FreezingModel() {
  const [mass, setMass] = useState(9);
  const [equal, setEqual] = useState(false);
  return (
    <Model title="Does the salt with more ions always win?">
      <p>
        Compare separate 1.00 kg portions of water with ideal solutes. Switch from equal grams to
        equal moles and look for the pair that trades places.
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        <button className="pill-btn" onClick={() => setEqual(false)} aria-pressed={!equal}>
          Equal masses
        </button>
        <button className="pill-btn" onClick={() => setEqual(true)} aria-pressed={equal}>
          Equal moles
        </button>
      </div>
      <div aria-live="polite" className="model-bars">
        {solutes.map(([name, molar, i]) => {
          const mol = equal ? mass / 100 : mass / molar;
          const drop = mol * i * 1.86;
          return (
            <div key={name}>
              <span>{name}</span>
              <span className="drop-track">
                <span style={{ width: drop * 100 + "%" }} />
              </span>
              <span>−{drop.toFixed(3)} °C</span>
            </div>
          );
        })}
      </div>
      <Range
        label={equal ? "Amount of each solute" : "Mass of each solute"}
        min={1}
        max={15}
        step={0.5}
        value={mass}
        display={equal ? (mass / 100).toFixed(3) + " mol" : mass.toFixed(1) + " g"}
        onChange={setMass}
      />
      <figcaption>
        Longer bars mean a larger freezing-point depression.{" "}
        {equal
          ? "At equal moles the ion count determines the ranking. Both molecular solutes tie."
          : "At equal masses, NaCl gives more particles per gram than CaCl₂ despite releasing fewer per formula unit."}
      </figcaption>
    </Model>
  );
}
