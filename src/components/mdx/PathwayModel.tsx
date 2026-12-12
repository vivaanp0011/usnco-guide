"use client";

import { useState } from "react";
import { competingPaths } from "@/lib/chemistry";
import { Model, Range } from "./Model";

export function PathwayModel() {
  const [back, setBack] = useState(9);
  const [onward, setOnward] = useState(1);
  const { intermediate, productRate, returnRate, fraction } = competingPaths(back, onward);
  const percent = fraction * 100;
  return (
    <Model title="Which way does the intermediate go?">
      <p>
        Hold the rate of formation of I at 400 μM/s. Adjust the two first-order rates at which it
        disappears. Compare the concentration of I with the rate of product formation.
      </p>
      <div className="branch-bar" aria-hidden>
        <span style={{ width: 100 - percent + "%" }} />
        <span style={{ width: percent + "%" }} />
      </div>
      <div className="model-readings">
        <span>Back to A + B · {(returnRate * 1e6).toFixed(1)} μM/s</span>
        <span>On to P · {(productRate * 1e6).toFixed(1)} μM/s</span>
      </div>
      <div className="model-inputs mt-4">
        <Range
          label="Return rate k₋₁"
          min={1}
          max={20}
          value={back}
          display={back + " s⁻¹"}
          onChange={setBack}
        />
        <Range
          label="Product rate k₂"
          min={1}
          max={20}
          value={onward}
          display={onward + " s⁻¹"}
          onChange={setOnward}
        />
      </div>
      <figcaption aria-live="polite">
        At steady state, [I] is <strong>{(intermediate * 1e6).toFixed(1)} μM</strong>. About{" "}
        <strong>{percent.toFixed(1)}%</strong> of the intermediates go on to P. The two outgoing
        rates add to 400 μM/s. Try doubling both constants.
      </figcaption>
    </Model>
  );
}
