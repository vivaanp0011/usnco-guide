"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Search, X } from "lucide-react";
import { elements, findElements, type ChemicalElement } from "../../../content/elements";

function location(e: ChemicalElement) {
  if (e.group) return "Group " + e.group;
  return e.period === 6 ? "Lanthanide" : "Actinide";
}
function family(e: ChemicalElement) {
  if (e.group === 1 && e.number > 1) return "Alkali metal";
  if (e.group === 2) return "Alkaline earth";
  if (e.group === 17) return "Halogen";
  if (e.group === 18) return "Noble gas";
  return undefined;
}
const periods = [1, 2, 3, 4, 5, 6, 7];
const families = ["Alkali metal", "Alkaline earth", "Halogen", "Noble gas"];

export function ElementTable() {
  const [selected, select] = useState(elements[5]);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const filtering = !!query.trim();
  const matches = findElements(query);
  const current = filtering ? matches[0] : selected;
  const period = selected.period;

  function pick(element: ChemicalElement) {
    select(element);
    if (filtering) {
      setQuery("");
      input.current?.focus();
    }
  }

  function navigate(e: KeyboardEvent<HTMLButtonElement>, element: ChemicalElement) {
    if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const visible = Array.from(
      grid.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
    ).filter((button) => button.getClientRects().length > 0);
    const index = visible.indexOf(e.currentTarget);
    if (index < 0) return;
    let next: HTMLButtonElement | undefined;
    if (e.key === "Home") next = visible[0];
    else if (e.key === "End") next = visible.at(-1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight")
      next = visible[index + (e.key === "ArrowLeft" ? -1 : 1)];
    else {
      const direction = e.key === "ArrowUp" ? -1 : 1;
      const active = e.currentTarget.getBoundingClientRect();
      const coords = visible.map((btn) => ({ btn, rect: btn.getBoundingClientRect() }));
      next = coords
        .filter(({ rect }) => (rect.top - active.top) * direction > 1)
        .sort(
          (a, b) =>
            direction * (a.rect.top - b.rect.top) ||
            Math.abs(a.rect.left - active.left) - Math.abs(b.rect.left - active.left),
        )[0]?.btn;
    }
    if (next) {
      next.focus();
      if (!filtering) select(elements[Number(next.value) - 1]);
    } else if (!filtering && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const adjacent = elements[element.number - 1 + (e.key === "ArrowRight" ? 1 : -1)];
      if (adjacent) {
        select(adjacent);
        requestAnimationFrame(() =>
          grid.current
            ?.querySelector<HTMLButtonElement>('button[value="' + adjacent.number + '"]')
            ?.focus(),
        );
      }
    }
  }

  return (
    <>
      <div className="element-head">
        <form
          role="search"
          aria-label="Elements"
          onSubmit={(e) => {
            e.preventDefault();
            if (current) pick(current);
          }}
        >
          <label className="filter-search">
            <Search size={17} />
            <input
              ref={input}
              className="ui-input"
              type="search"
              placeholder="Name, symbol or atomic number"
              aria-label="Find an element by name, symbol or atomic number"
              value={query}
              maxLength={36}
              onKeyDown={(e) => {
                if (e.key === "Escape") setQuery("");
              }}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {filtering && (
            <button
              type="button"
              className="icon-btn"
              aria-label="Clear element search"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
            >
              <X size={16} />
            </button>
          )}
        </form>
        <div className="element-preview" aria-live="polite" aria-atomic="true">
          {!current ? (
            <p>No match. Try an element symbol like Fe.</p>
          ) : (
            <>
              <span className="element-symbol">{current.symbol}</span>
              <div>
                <strong>
                  {current.number} · {current.name}
                </strong>
                <p>
                  Period {current.period} · {location(current)}
                  {family(current) ? " · " + family(current) : ""}
                </p>
              </div>
              <div className="element-mass">
                {current.mass ? (
                  <>
                    <strong>{current.mass}</strong> g/mol
                  </>
                ) : (
                  <span>No standard atomic weight</span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      {!filtering && (
        <div className="periods" role="group" aria-label="Choose a period">
          <span>Period</span>
          {periods.map((n) => (
            <button
              key={n}
              aria-pressed={n === period}
              onClick={() => select(elements.find((e) => e.period === n)!)}
            >
              {n}
            </button>
          ))}
        </div>
      )}
      <div
        className={filtering ? "element-grid matching" : "element-grid"}
        ref={grid}
        role="group"
        aria-label="Elements"
      >
        {!filtering && (
          <>
            {Array.from({ length: 18 }, (_, i) => (
              <span
                key={i}
                aria-hidden
                className="group-number"
                style={{ gridRow: 1, gridColumn: i + 1 }}
              >
                {i + 1}
              </span>
            ))}
            {["57–71", "89–103"].map((range, i) => (
              <span
                key={range}
                aria-hidden
                className="series-spacer"
                style={{ gridRow: i + 7, gridColumn: 3 }}
              >
                {range}
              </span>
            ))}
            {["La–Lu", "Ac–Lr"].map((range, i) => (
              <span
                key={range}
                aria-hidden
                className="series-label"
                data-top-series={i === 0}
                style={{ gridRow: i + 9, gridColumn: "1 / 3" }}
              >
                {range}
              </span>
            ))}
          </>
        )}
        {matches.map((el) => (
          <button
            type="button"
            key={el.symbol}
            value={el.number}
            aria-pressed={current === el}
            aria-label={
              el.number +
              " " +
              el.symbol +
              ", " +
              el.name +
              ", " +
              (el.mass ? el.mass + " grams per mole" : "no standard atomic weight")
            }
            title={el.name}
            data-top-series={el.row === 8}
            data-in-period={el.period === period}
            data-family={family(el)}
            style={{ "--col": el.column, "--row": el.row + 1 } as CSSProperties}
            tabIndex={filtering || current === el ? 0 : -1}
            onClick={() => pick(el)}
            onKeyDown={(e) => navigate(e, el)}
          >
            <small>{el.number}</small>
            <b>{el.symbol}</b>
            <span>{el.mass ?? "—"}</span>
          </button>
        ))}
      </div>
      <div className="element-key">
        {families.map((f) => (
          <span data-family={f} key={f}>
            {f}
          </span>
        ))}
      </div>
      <p className="ref-note">
        Select an element or move with the arrow keys. A dash means there is no standard atomic
        weight. A mass number for a particular isotope describes a different quantity.
      </p>
    </>
  );
}
