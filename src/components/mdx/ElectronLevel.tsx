export function ElectronLevel({ name, boxes }: { name: string; boxes: number[] }) {
  return (
    <div className="electron-level">
      <span>{name}</span>
      <div>
        {boxes.map((e, i) => (
          <span
            key={i}
            role="img"
            aria-label={"Orbital " + (i + 1) + ", " + e + (e === 1 ? " electron" : " electrons")}
          >
            {e === 2 ? "↑↓" : e === 1 ? "↑" : ""}
          </span>
        ))}
      </div>
    </div>
  );
}
