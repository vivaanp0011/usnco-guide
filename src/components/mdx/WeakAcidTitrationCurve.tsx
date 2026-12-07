"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type AcidPreset = {
  id: string;
  name: string;
  formula: string;
  pKa: number;
};

const ACIDS: AcidPreset[] = [
  { id: "formic", name: "Formic acid", formula: "HCOOH", pKa: 3.75 },
  { id: "acetic", name: "Acetic acid", formula: "CH₃COOH", pKa: 4.74 },
  { id: "hypochlorous", name: "Hypochlorous acid", formula: "HClO", pKa: 7.53 },
];

const KW = 1e-14;
const VA_ML = 25;
const CA = 0.1;
const CB = 0.1;
const N_HA0 = CA * (VA_ML / 1000);
const V_EQ = (N_HA0 / CB) * 1000;
const V_MAX = 45;

/**
 * Exact charge-balance solver for titrating weak monoprotic acid HA (VA_ML, CA)
 * with strong base NaOH (VbMl, CB) at 25 °C:
 *   [H+] + [Na+] = [OH-] + [A-]
 *   [H+] + Cb - Kw/[H+] - Ca * Ka / ([H+] + Ka) = 0
 * Strictly decreasing in pH on [0, 14], so bisection always converges to the
 * exact physical pH without the low-volume Henderson–Hasselbalch dip.
 */
function phAtBaseVolume(VbMl: number, pKa: number): number {
  const ka = 10 ** -pKa;
  const vTotL = (VA_ML + Math.max(0, VbMl)) / 1000;
  const ca = N_HA0 / vTotL;
  const cb = (CB * (Math.max(0, VbMl) / 1000)) / vTotL;

  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const h = 10 ** -mid;
    const f = h + cb - KW / h - (ca * ka) / (h + ka);
    if (f > 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
}

function regionSummary(vMl: number, pKa: number): { label: string; detail: string } {
  if (vMl <= 0.2) {
    return {
      label: "Initial weak acid",
      detail: "Only HA is present in water; pH is governed by weak-acid dissociation (Ka).",
    };
  }
  if (Math.abs(vMl - V_EQ / 2) <= 0.8) {
    return {
      label: "Half-equivalence point",
      detail: `[HA] = [A⁻], so pH = pKa = ${pKa.toFixed(2)}. Maximum buffer capacity.`,
    };
  }
  if (vMl < V_EQ - 0.6) {
    return {
      label: "Buffer region",
      detail: "Both HA and A⁻ are present in comparable amounts; Henderson–Hasselbalch applies.",
    };
  }
  if (Math.abs(vMl - V_EQ) <= 0.6) {
    return {
      label: "Equivalence point",
      detail: "All HA is neutralized to A⁻. Conjugate base hydrolysis makes pH > 7.",
    };
  }
  return {
    label: "Excess strong base",
    detail: "Unreacted OH⁻ dominates solution pH; hydrolysis of A⁻ is negligible.",
  };
}

export function WeakAcidTitrationCurve() {
  const [acidId, setAcidId] = useState<string>("acetic");
  const [volumeMl, setVolumeMl] = useState<number>(12.5);

  const acid = ACIDS.find((a) => a.id === acidId) ?? ACIDS[1];

  const points = useMemo(() => {
    const pts: { v: number; ph: number }[] = [];
    for (let i = 0; i <= 150; i++) {
      const v = (V_MAX * i) / 150;
      pts.push({ v, ph: phAtBaseVolume(v, acid.pKa) });
    }
    return pts;
  }, [acid.pKa]);

  const width = 560;
  const height = 285;
  const pad = { l: 46, r: 20, t: 18, b: 42 };
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;

  const phMin = 2;
  const phMax = 13;

  const x = (v: number) => pad.l + (v / V_MAX) * plotW;
  const y = (ph: number) =>
    pad.t + ((phMax - Math.min(phMax, Math.max(phMin, ph))) / (phMax - phMin)) * plotH;

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(p.v).toFixed(1)} ${y(p.ph).toFixed(1)}`)
    .join(" ");

  const currentPh = phAtBaseVolume(volumeMl, acid.pKa);
  const phHalf = phAtBaseVolume(V_EQ / 2, acid.pKa);
  const phEq = phAtBaseVolume(V_EQ, acid.pKa);
  const region = regionSummary(volumeMl, acid.pKa);

  const quickPoints = [
    { label: "0 mL", v: 0 },
    { label: "½ Veq (12.5)", v: 12.5 },
    { label: "Veq (25.0)", v: 25 },
    { label: "35.0 mL", v: 35 },
  ];

  return (
    <figure className="my-10 border-y border-border py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <figcaption className="font-[family-name:var(--font-display)] text-base font-medium text-foreground">
          Fig. 1 — Titration of 25.0 mL of 0.100 M {acid.formula} with 0.100 M NaOH
        </figcaption>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose weak acid">
          {ACIDS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAcidId(item.id)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs whitespace-nowrap transition-colors",
                item.id === acid.id
                  ? "border-foreground bg-foreground text-background"
                  : "border-input text-muted-foreground hover:border-foreground hover:text-foreground",
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full text-foreground"
          role="img"
          aria-label={`Titration curve for ${acid.name}. At ${volumeMl.toFixed(1)} mL NaOH, pH is ${currentPh.toFixed(2)}.`}
        >
          <rect
            x={pad.l}
            y={pad.t}
            width={plotW}
            height={plotH}
            fill="none"
            className="stroke-border"
            strokeWidth={1}
          />

          {[3, 5, 7, 9, 11].map((ph) => (
            <g key={ph}>
              <line
                x1={pad.l}
                x2={pad.l + plotW}
                y1={y(ph)}
                y2={y(ph)}
                className="stroke-border"
                strokeWidth={1}
                strokeDasharray={ph === 7 ? "4 3" : undefined}
              />
              <text
                x={pad.l - 8}
                y={y(ph) + 4}
                textAnchor="end"
                className="fill-muted-foreground font-mono text-[10px]"
              >
                {ph}
              </text>
            </g>
          ))}

          {[0, 12.5, 25, 37.5].map((vol) => (
            <g key={vol}>
              <line
                x1={x(vol)}
                x2={x(vol)}
                y1={pad.t}
                y2={pad.t + plotH}
                className="stroke-border/70"
                strokeWidth={1}
                strokeDasharray={vol === 25 ? "3 3" : undefined}
              />
              <text
                x={x(vol)}
                y={pad.t + plotH + 16}
                textAnchor="middle"
                className="fill-muted-foreground font-mono text-[10px]"
              >
                {vol}
              </text>
            </g>
          ))}

          <text
            x={pad.l + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            className="fill-muted-foreground text-[11px]"
          >
            Volume of 0.100 M NaOH added (mL)
          </text>
          <text
            x={14}
            y={pad.t + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${pad.t + plotH / 2})`}
            className="fill-muted-foreground text-[11px]"
          >
            pH
          </text>

          <circle cx={x(V_EQ / 2)} cy={y(phHalf)} r={3} className="fill-muted-foreground" />
          <circle cx={x(V_EQ)} cy={y(phEq)} r={3} className="fill-muted-foreground" />

          <path d={pathD} fill="none" className="stroke-foreground" strokeWidth={2} />

          <line
            x1={x(volumeMl)}
            x2={x(volumeMl)}
            y1={y(currentPh)}
            y2={pad.t + plotH}
            className="stroke-foreground/45"
            strokeWidth={1}
            strokeDasharray="3 2"
          />
          <line
            x1={pad.l}
            x2={x(volumeMl)}
            y1={y(currentPh)}
            y2={y(currentPh)}
            className="stroke-foreground/45"
            strokeWidth={1}
            strokeDasharray="3 2"
          />
          <circle
            cx={x(volumeMl)}
            cy={y(currentPh)}
            r={5.5}
            className="fill-foreground stroke-background"
            strokeWidth={2}
          />
        </svg>
      </div>

      <div className="mt-5 space-y-4 border-t border-border pt-4">
        <div>
          <div className="flex items-baseline justify-between gap-2 text-sm">
            <label htmlFor="titration-vol-slider" className="text-muted-foreground">
              NaOH added:{" "}
              <span className="font-mono font-medium tabular-nums text-foreground">
                {volumeMl.toFixed(1)} mL
              </span>
            </label>
            <span className="font-mono text-sm font-medium tabular-nums text-foreground">
              pH = {currentPh.toFixed(2)}
            </span>
          </div>
          <input
            id="titration-vol-slider"
            type="range"
            min={0}
            max={V_MAX}
            step={0.5}
            value={volumeMl}
            onChange={(e) => setVolumeMl(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-foreground"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {quickPoints.map((pt) => (
            <button
              key={pt.label}
              type="button"
              onClick={() => setVolumeMl(pt.v)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-xs whitespace-nowrap transition-colors",
                Math.abs(volumeMl - pt.v) < 0.01
                  ? "border-foreground bg-foreground text-background"
                  : "border-input text-muted-foreground hover:border-foreground hover:text-foreground",
              )}
            >
              {pt.label}
            </button>
          ))}
        </div>

        <p className="text-ui-meta text-muted-foreground">
          <span className="font-medium text-foreground">{region.label}</span>{" "}
          <span className="font-mono">
            (pKa = {acid.pKa.toFixed(2)}, Veq pH = {phEq.toFixed(2)})
          </span>{" "}
          — {region.detail}
        </p>
      </div>
    </figure>
  );
}