"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { analyzeFormula } from "@/lib/formula";

const examples = ["Ca(OH)2", "Fe2(SO4)3", "CuSO4·5H2O", "(NH4)2HPO4"];
const subscripts = "₀₁₂₃₄₅₆₇₈₉";
function pretty(formula: string) {
  return formula.replace(
    /([A-Za-z)\]])(\d+)/g,
    (_, symbol, number: string) => symbol + [...number].map((d) => subscripts[Number(d)]).join(""),
  );
}

export function FormulaLab() {
  const [value, setValue] = useState(examples[1]);
  const [result, setResult] = useState<ReturnType<typeof analyzeFormula>>();
  const [error, setError] = useState("");
  function change(next: string) {
    setValue(next);
    setResult(undefined);
    setError("");
  }
  function calculate() {
    try {
      setResult(analyzeFormula(value));
      setError("");
    } catch (err) {
      setResult(undefined);
      setError(err instanceof Error ? err.message : "Check the formula.");
    }
  }
  return (
    <>
      <p>
        Predict the atom counts first. A subscript after a closing bracket multiplies every atom
        inside it. A coefficient after a hydrate dot multiplies the whole group that follows.
      </p>
      <form
        className="formula-form"
        onSubmit={(e) => {
          e.preventDefault();
          calculate();
        }}
      >
        <label>
          <span className="sr-only">Chemical formula</span>
          <input
            type="text"
            className="ui-input"
            maxLength={120}
            value={value}
            placeholder="Enter a formula"
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            aria-describedby="formula-help"
            aria-invalid={!!error}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <button className="action main" type="submit">
          Show breakdown <ArrowRight size={16} />
        </button>
      </form>
      <p id="formula-help" className="ref-note">
        Use capital letters to start symbols. CO has two elements. Co is cobalt. Try ordinary digits
        or subscripts, parentheses, square brackets and hydrates.
      </p>
      <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="Try a formula">
        {examples.map((example) => (
          <button
            className="pill-btn"
            key={example}
            aria-pressed={value === example}
            onClick={() => change(example)}
          >
            {pretty(example)}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="text-destructive text-ui mt-4">
          {error}
        </p>
      )}
      <div aria-live="polite" aria-atomic="true">
        {result && (
          <div className="formula-total">
            <strong>{pretty(result.formula)}</strong>
            <span>
              {result.total === null ? "No standard average mass" : result.total + " g/mol"}
            </span>
          </div>
        )}
      </div>
      {result && (
        <>
          <div
            className="scroll-table"
            role="group"
            tabIndex={0}
            aria-label="Molar mass calculation"
          >
            <table>
              <thead>
                <tr>
                  <th>Element</th>
                  <th>Atoms</th>
                  <th>Mass per mole of atoms</th>
                  <th>Contribution</th>
                </tr>
              </thead>
              <tbody>
                {result.terms.map(({ element, count, factors, contribution }) => {
                  const text = factors.map((group) => group.join(" × ")).join(" + ");
                  return (
                    <tr key={element.symbol}>
                      <th scope="row">
                        {element.symbol} · {element.name}
                      </th>
                      <td>
                        {text}
                        {text !== String(count) && <strong> = {count}</strong>}
                      </td>
                      <td>{element.mass ? element.mass + " g/mol" : "—"}</td>
                      <td>{contribution !== null ? contribution + " g/mol" : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p>
            {result.total === null
              ? "At least one element lacks a standard atomic weight. The atom counts still apply. Use the isotope data in the question."
              : "Multiply each atom count by its tabulated molar mass and add the contributions. Round the final result to the precision the problem requests."}
          </p>
          <Link className="more mt-4" href="/lessons/mole-map">
            Convert mass to moles and particles <ArrowRight size={15} />
          </Link>
        </>
      )}
    </>
  );
}
