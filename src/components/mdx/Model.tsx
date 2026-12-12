import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

export function Model({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="model" id="model">
      <div className="activity-label">
        <SlidersHorizontal size={16} /> Interactive model
      </div>
      <h3>{title}</h3>
      {children}
    </figure>
  );
}

export function Range({
  label,
  value,
  min,
  max,
  onChange,
  step = 1,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="model-range">
      <span>{label}</span>
      <output>{display ?? value}</output>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        aria-label={label}
        aria-valuetext={display ?? String(value)}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
    </label>
  );
}
