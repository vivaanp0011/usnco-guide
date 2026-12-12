"use client";

import { useState } from "react";
import { concentrationCell } from "@/lib/chemistry";
import { Model, Range } from "./Model";

function molarity(log: number) {
  return (10 ** log).toFixed(-log) + " M";
}

export function CellModel() {
  const [left, setLeft] = useState(-3);
  const [right, setRight] = useState(-1);
  const volts = concentrationCell(10 ** left, 10 ** right);
  const flow =
    volts === 0 ? "No net flow" : volts > 0 ? "Electrons flow right" : "Electrons flow left";
  return (
    <Model title="Reverse the electron flow">
      <p>
        Both electrodes are copper. Drag either slider one step to change its Cu²⁺ concentration by
        a factor of ten. The positive lead of the meter stays on the right.
      </p>
      <svg
        viewBox="0 0 396 210"
        className="plot"
        role="img"
        aria-label={"Copper concentration cell. " + flow + " when the circuit is closed."}
      >
        <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round">
          <path d="M56 82 V29 H340 V82" />
          <rect
            x="145"
            y="10"
            width="106"
            height="38"
            rx="8"
            fill="var(--secondary)"
            stroke="var(--primary)"
          />
          {volts !== 0 && (
            <path
              d="M95 22 l9 7 -9 7 M292 22 l9 7 -9 7"
              transform={volts < 0 ? "translate(396 0) scale(-1 1)" : undefined}
            />
          )}
          <path
            d="M110 130 V100 Q110 79 131 79 H265 Q286 79 286 100 V130"
            strokeWidth="16"
            opacity=".5"
          />
          <path
            d="M110 130 V100 Q110 79 131 79 H265 Q286 79 286 100 V130"
            stroke="var(--card)"
            strokeWidth="12"
          />
        </g>
        <g textAnchor="middle">
          <text x="198" y="34" style={{ fill: "var(--primary)", fontSize: 16, fontWeight: 650 }}>
            {volts > 0 ? "+" : ""}
            {(volts * 1000).toFixed(1)} mV
          </text>
          <text x="134" y="19">
            −
          </text>
          <text x="262" y="19">
            +
          </text>
          <text x="198" y="67">
            Salt bridge
          </text>
          {[left, right].map((n, i) => {
            const same = volts === 0;
            const anode = i === 0 ? volts > 0 : volts < 0;
            return (
              <g key={i} transform={i ? "translate(236 0)" : ""}>
                <rect x={i ? 94 : 46} y="62" width="20" height="94" rx="2" fill="#bc7038" />
                <path
                  d="M16 110 H144 V165 Q144 174 135 174 H25 Q16 174 16 165Z"
                  fill="#348ce0"
                  opacity={0.12 + 0.09 * (n + 5)}
                />
                <path
                  d="M16 86 V165 Q16 174 25 174 H135 Q144 174 144 165 V86"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <text x={i ? 57 : 103} y="153">
                  Cu²⁺
                </text>
                <text x="80" y="195">
                  {same ? "Copper" : anode ? "Anode · Cu dissolves" : "Cathode · Cu plates"}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <div className="model-readings" aria-live="polite">
        <span>{(volts * 1000).toFixed(1)} mV</span>
        <span>
          {flow}
          {volts !== 0 && " on closing the circuit"}
        </span>
      </div>
      <div className="model-inputs">
        <Range
          label="Left [Cu²⁺]"
          min={-5}
          max={0}
          value={left}
          display={molarity(left)}
          onChange={setLeft}
        />
        <Range
          label="Right [Cu²⁺]"
          min={-5}
          max={0}
          value={right}
          display={molarity(right)}
          onChange={setRight}
        />
      </div>
      <figcaption>
        {volts === 0
          ? "Equal activities give equal electrode potentials."
          : "The more dilute side produces Cu²⁺ and the more concentrated side consumes it."}{" "}
        This is the ideal open-circuit voltage at 25 °C, ignoring liquid junction potentials and
        using concentrations for activities.
      </figcaption>
    </Model>
  );
}
