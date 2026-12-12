"use client";

import { useState } from "react";
import { remainingFraction } from "@/lib/chemistry";
import { Model, Range } from "./Model";
import { TimePlot } from "./TimePlot";

export function RateModel() {
  const [order, setOrder] = useState(1);
  const [time, setTime] = useState(2);
  const curves = [{ label: "Fraction left", value: (t: number) => remainingFraction(order, t) }];
  return (
    <Model title="Same first half-life, different futures">
      <p>
        All three samples start at 1.00 M and reach 0.50 M in one time unit. Predict how much
        remains after two units, then compare the curves.
      </p>
      <div className="flex flex-wrap gap-2">
        {["Zero order", "First order", "Second order"].map((name, i) => (
          <button
            key={name}
            type="button"
            className="pill-btn"
            aria-pressed={i === order}
            onClick={() => setOrder(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <TimePlot
        time={time}
        max={4}
        curves={curves}
        yTitle="Fraction left"
        xTitle="Time in initial half-lives"
      />
      <Range
        label="Time"
        value={time}
        min={0}
        max={4}
        step={0.05}
        onChange={setTime}
        display={time.toFixed(2) + " initial half-lives"}
      />
      <figcaption aria-live="polite">
        <strong>{(100 * remainingFraction(order, time)).toFixed(1)}% remains.</strong>{" "}
        {
          [
            "A fixed amount disappears each second until the reactant runs out.",
            "The same fraction disappears in every equal time interval.",
            "As concentration falls, the next halving takes twice as long.",
          ][order]
        }
      </figcaption>
    </Model>
  );
}
