"use client";

/**
 * Schematic weak acid (HA) + strong base (NaOH) titration curve for teaching.
 * Acetic-acid-like defaults: 25.0 mL of 0.100 M HA, 0.100 M NaOH, Ka = 1.8×10⁻⁵.
 */

const PKA = 4.74;
const KA = 10 ** -PKA;
const KW = 1e-14;
const KB = KW / KA;

const VA_ML = 25;
const CA = 0.1;
const CB = 0.1;
const N_HA0 = CA * (VA_ML / 1000);
const V_EQ = (N_HA0 / CB) * 1000; // 25 mL

function phAtBaseVolume(VbMl: number): number {
  const Vb = VbMl / 1000;
  const nOh = CB * Vb;
  const Vtot = (VA_ML + VbMl) / 1000;

  if (VbMl <= 0.001) {
    const x = Math.sqrt(KA * CA);
    return -Math.log10(x);
  }

  if (nOh < N_HA0 * 0.9999) {
    const nA = nOh;
    const nHa = N_HA0 - nOh;
    if (nHa < 1e-12) return PKA;
    const ratio = nA / nHa;
    return PKA + Math.log10(ratio);
  }

  if (nOh <= N_HA0 * 1.0001) {
    const Cb = N_HA0 / Vtot;
    const x = Math.sqrt(KB * Cb);
    const pOh = -Math.log10(x);
    return 14 - pOh;
  }

  const nExcess = nOh - N_HA0;
  const oh = nExcess / Vtot;
  const pOh = -Math.log10(oh);
  return 14 - pOh;
}

type Point = { v: number; ph: number };

function sampleCurve(): Point[] {
  const pts: Point[] = [];
  const vmax = V_EQ * 1.8;
  for (let i = 0; i <= 120; i++) {
    const v = (vmax * i) / 120;
    pts.push({ v, ph: phAtBaseVolume(v) });
  }
  return pts;
}

export function WeakAcidTitrationCurve() {
  const points = sampleCurve();
  const width = 560;
  const height = 300;
  const pad = { l: 52, r: 24, t: 24, b: 44 };
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;

  const vMax = points[points.length - 1].v;
  const phMin = 2;
  const phMax = 12;

  const x = (v: number) => pad.l + (v / vMax) * plotW;
  const y = (ph: number) => pad.t + ((phMax - ph) / (phMax - phMin)) * plotH;

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(p.v).toFixed(1)} ${y(p.ph).toFixed(1)}`)
    .join(" ");

  const vHalf = V_EQ / 2;
  const phHalf = phAtBaseVolume(vHalf);
  const phEq = phAtBaseVolume(V_EQ);
  const ph0 = phAtBaseVolume(0);

  const markers = [
    { v: 0, ph: ph0, label: "Initial", sub: `pH ≈ ${ph0.toFixed(2)}` },
    { v: vHalf, ph: phHalf, label: "Half-equiv.", sub: `½Veq, pH = pKa` },
    { v: V_EQ, ph: phEq, label: "Equivalence", sub: `Veq = ${V_EQ.toFixed(0)} mL` },
  ];

  return (
    <figure className="my-6 rounded-lg border border-border bg-card p-4">
      <figcaption className="mb-3 text-sm font-medium text-foreground">
        Weak acid + strong base: pH vs. NaOH volume (0.100 M HA, 25.0 mL; 0.100 M NaOH)
      </figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full max-w-2xl text-foreground"
        role="img"
        aria-label="Titration curve showing pH rising from about 3 to above 8 at equivalence"
      >
        <rect x={pad.l} y={pad.t} width={plotW} height={plotH} className="fill-muted/30" />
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
            <text x={pad.l - 8} y={y(ph) + 4} textAnchor="end" className="fill-muted-foreground text-[10px]">
              {ph}
            </text>
          </g>
        ))}
        <text x={pad.l + plotW / 2} y={height - 8} textAnchor="middle" className="fill-muted-foreground text-[11px]">
          Volume of NaOH added (mL)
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
        <path d={pathD} fill="none" className="stroke-primary" strokeWidth={2.5} />
        {markers.map((m) => (
          <g key={m.label}>
            <circle cx={x(m.v)} cy={y(m.ph)} r={5} className="fill-primary" />
            <line x1={x(m.v)} x2={x(m.v)} y1={y(m.ph)} y2={pad.t + plotH} className="stroke-primary/40" strokeDasharray="3 2" />
            <text x={x(m.v) + 6} y={y(m.ph) - 8} className="fill-foreground text-[10px] font-medium">
              {m.label}
            </text>
            <text x={x(m.v) + 6} y={y(m.ph) + 4} className="fill-muted-foreground text-[9px]">
              {m.sub}
            </text>
          </g>
        ))}
        <text x={x(V_EQ * 0.35)} y={y(6)} className="fill-muted-foreground text-[10px]">
          Buffer region
        </text>
        <text x={x(V_EQ * 1.12)} y={y(10)} className="fill-muted-foreground text-[10px]">
          Excess OH⁻
        </text>
      </svg>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Vertical dashed lines mark initial, half-equivalence (½Veq), and equivalence (Veq). The steep rise occurs
        near Veq; equivalence pH is basic because A⁻ hydrolyzes water.
      </p>
    </figure>
  );
}