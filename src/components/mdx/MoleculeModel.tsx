"use client";

import { useState } from "react";
import { Model, Range } from "./Model";

function Molecules({ type, count }: { type: "N₂" | "H₂" | "NH₃"; count: number }) {
  return (
    <div className="molecules">
      <b>
        {count} {type}
      </b>
      <div aria-hidden>
        {Array.from({ length: count }, (_, i) => (
          <svg
            key={i}
            width="34"
            height="33"
            viewBox="0 0 40 40"
            stroke="var(--foreground)"
            strokeWidth="1.2"
          >
            {type === "NH₃" ? (
              <>
                <circle cx="20" cy="8" r="6.7" fill="var(--card)" />
                <circle cx="20" cy="20" r="10.5" fill="var(--primary)" />
                <circle cx="10" cy="29" r="7" fill="var(--card)" />
                <circle cx="30" cy="29" r="7" fill="var(--card)" />
              </>
            ) : (
              [0, 1].map((k) => (
                <circle
                  key={k}
                  cx={12 + k * 15}
                  cy={23 - k * 6}
                  fill={type === "N₂" ? "var(--primary)" : "var(--card)"}
                  r={type === "N₂" ? 10 : 8}
                />
              ))
            )}
          </svg>
        ))}
      </div>
    </div>
  );
}

export function MoleculeModel() {
  const [n, setN] = useState(3);
  const [h, setH] = useState(6);
  const times = Math.min(n, Math.floor(h / 3));
  return (
    <Model title="Which molecules are left over?">
      <p>
        Set the initial molecule counts. Each complete reaction uses one N₂ and three H₂ to make two
        NH₃.
      </p>
      <div className="model-inputs">
        <Range min={1} max={5} value={n} label="N₂ molecules" onChange={setN} />
        <Range min={1} max={12} value={h} label="H₂ molecules" onChange={setH} />
      </div>
      <div className="molecule-result" aria-live="polite">
        <Molecules type="NH₃" count={2 * times} />
        <Molecules type="N₂" count={n - times} />
        <Molecules type="H₂" count={h - 3 * times} />
      </div>
      <figcaption>
        {times} complete {times === 1 ? "reaction" : "reactions"}.{" "}
        {3 * n === h
          ? "Both reactants run out together."
          : 3 * n < h
            ? "All the N₂ is used. More hydrogen alone cannot help."
            : "There is too little H₂ to use the remaining nitrogen. Another reaction needs " +
              (3 - (h - 3 * times)) +
              " more H₂."}
      </figcaption>
    </Model>
  );
}
