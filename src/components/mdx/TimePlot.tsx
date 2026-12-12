type Curve = { label: string; value: (time: number) => number };

export function TimePlot({
  curves,
  time,
  max,
  yTitle,
  xTitle,
  peak = 1,
}: {
  curves: Curve[];
  time: number;
  max: number;
  yTitle: string;
  xTitle: string;
  peak?: number;
}) {
  const x = (t: number) => 46 + (350 * t) / max;
  const y = (v: number) => 216 - (172 * v) / peak;
  return (
    <svg
      className="plot"
      viewBox="0 0 418 272"
      role="img"
      aria-label={yTitle + " vs. " + xTitle + " for " + curves.map((c) => c.label).join(" and ")}
    >
      <text x="16" y="21">
        {yTitle}
      </text>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <g key={t}>
          <line x1="46" x2="396" y1={y(peak * t)} y2={y(peak * t)} stroke="var(--border)" />
          <text x="40" y={y(peak * t) + 4} textAnchor="end">
            {+(t * peak).toFixed(2)}
          </text>
          <text x={x(max * t)} y="237" textAnchor="middle">
            {t * max}
          </text>
        </g>
      ))}
      <text x="221" y="263" textAnchor="middle">
        {xTitle}
      </text>
      <path d="M46 44V216H396" stroke="var(--input)" fill="none" />
      <path d={"M" + x(time) + " 44V216"} stroke="var(--muted-foreground)" strokeDasharray="2 4" />
      {curves.map(({ label, value }, i) => {
        const color = i === 0 ? "var(--primary)" : "var(--other-curve)";
        const points = Array.from({ length: 201 }, (_, j) => {
          const t = (max * j) / 200;
          return x(t).toFixed(2) + "," + y(value(t)).toFixed(2);
        });
        return (
          <g key={label}>
            <polyline
              points={points.join(" ")}
              strokeWidth="2.8"
              fill="none"
              stroke={color}
              strokeDasharray={i === 0 ? undefined : "6 3"}
            />
            {i === 0 ? (
              <circle cx={x(time)} cy={y(value(time))} r="5" fill={color} />
            ) : (
              <rect x={x(time) - 4} y={y(value(time)) - 4} width="8" height="8" fill={color} />
            )}
          </g>
        );
      })}
    </svg>
  );
}
