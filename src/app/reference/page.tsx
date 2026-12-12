import Link from "next/link";
import katex from "katex";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { examCycle2027 as acs } from "../../../content/resources";
import { paperUrl } from "../../../content/exam-practice";
import { ElementTable } from "./ElementTable";
import { FormulaLab } from "./FormulaLab";
import "./reference.css";

const path = "/reference";
const title = "Periodic table, molar mass and chemistry formulas";
const description =
  "Find elements by name, symbol or atomic number. Break down a formula, check molar mass and choose the right constants and equations for USNCO practice.";
export const metadata = pageMetadata({ title, description, path });

const constants = [
  ["Gas constant R", "8.314 J mol⁻¹ K⁻¹", "Use joules for energy, including activation energy."],
  [
    "Gas constant R",
    "0.08314 L bar mol⁻¹ K⁻¹",
    "For PV = nRT with liters and bar. For liters and atm, use 0.08206.",
  ],
  [
    "Faraday constant F",
    "96,500 C mol⁻¹",
    "Charge per mole of electrons. A volt times a coulomb is a joule.",
  ],
  [
    "Avogadro constant",
    "6.022 × 10²³ mol⁻¹",
    "Name the particles being counted before multiplying.",
  ],
  [
    "Planck constant h",
    "6.626 × 10⁻³⁴ J s",
    "With frequency in hertz, the energy is in joules per photon.",
  ],
  [
    "Speed of light c",
    "2.998 × 10⁸ m s⁻¹",
    "Convert nanometers to meters before dividing by wavelength.",
  ],
  [
    "Specific heat of liquid water",
    "4.184 J g⁻¹ K⁻¹",
    "Use mass in grams and subtract the initial temperature from the final temperature.",
  ],
  ["Temperature", "T in K = t in °C + 273.15", "A difference of 1 °C equals a difference of 1 K."],
  [
    "Pressure",
    "1 atm = 760 mmHg ≈ 1.013 bar",
    "Use the same pressure unit for the gas constant and the gas.",
  ],
];

const supplied = [
  [
    "Nernst equation",
    String.raw`E=E^\circ-\frac{RT}{nF}\ln Q`,
    "Write the balanced cell reaction first. Its electron count sets n and its direction sets Q.",
    "nernst",
  ],
  [
    "van ’t Hoff equation",
    String.raw`\ln K=-\frac{\Delta H^\circ}{R}\frac{1}{T}+C`,
    "Plot ln K against 1/T. If the reaction enthalpy is nearly constant, the slope is −ΔH°/R.",
    "le-chatelier",
  ],
  [
    "Two temperatures",
    String.raw`\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)`,
    "A positive barrier gives a larger rate constant at the higher temperature. Keep the temperature indices in order.",
    "rate-laws",
  ],
];
const recall = [
  [
    "Solution concentration",
    String.raw`c=\frac{n}{V}`,
    "Use final solution volume in liters for molarity. Count ions after any reaction.",
    "solutions-conc",
  ],
  [
    "Ideal gases",
    String.raw`PV=nRT`,
    "Use absolute pressure and kelvin. In a mixture, pair a partial pressure with moles of that component.",
    "ideal-gas",
  ],
  [
    "Photon energy",
    String.raw`E=h\nu=\frac{hc}{\lambda}`,
    "Use the vacuum wavelength. Multiply by the Avogadro constant for one mole of photons.",
    "light-and-spectra",
  ],
  [
    "Calorimetry",
    String.raw`q=mc\Delta T`,
    "This covers a temperature change at roughly constant specific heat. Treat each phase change separately.",
    "phase-energy",
  ],
  [
    "Free energy",
    String.raw`\Delta G=\Delta G^\circ+RT\ln Q`,
    "At equilibrium ΔG = 0 and Q = K, so ΔG° = −RT ln K.",
    "gibbs-spontaneity",
  ],
  [
    "Buffer pH",
    String.raw`\mathrm{pH}=\mathrm{p}K_a+\log_{10}\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`,
    "Account for neutralization first. Check that both members of the buffer remain before using concentrations in this approximation.",
    "buffers",
  ],
  [
    "Electrolysis",
    String.raw`n_{e^-}=\frac{It}{F}`,
    "Use seconds and amperes for constant current. Convert moles of electrons into product using the half-reaction and current efficiency.",
    "electrolysis",
  ],
];

function EquationList({ rows }: { rows: string[][] }) {
  return (
    <div className="equation-list">
      {rows.map(([label, tex, tip, slug]) => (
        <div key={label}>
          <div>
            <h3>{label}</h3>
            <div
              className="ref-equation"
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(tex, { trust: false, displayMode: true }),
              }}
            />
          </div>
          <p>
            {tip}{" "}
            <Link className="more" href={"/lessons/" + slug}>
              Study this <ArrowRight size={14} />
            </Link>
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ReferencePage() {
  return (
    <>
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <header className="page-intro">
        <p className="eyebrow">Study tools</p>
        <h1 className="page-title">Chemistry reference</h1>
        <p>
          Look up a value, check the units and try the calculation on paper. Use the data in your
          question whenever its rounding differs.
        </p>
        <nav className="flex flex-wrap gap-2 mt-5" aria-label="Reference sections">
          <a className="pill-btn" href="#elements">
            Periodic table
          </a>
          <a className="pill-btn" href="#formula">
            Molar mass
          </a>
          <a className="pill-btn" href="#constants">
            Constants
          </a>
          <a className="pill-btn" href="#equations">
            Equations
          </a>
        </nav>
      </header>
      <section className="element-section" id="elements" aria-labelledby="elements-title">
        <div className="group-heading">
          <h2 className="section-heading" id="elements-title">
            Periodic table
          </h2>
          <a className="more" href={acs.periodic} target="_blank" rel="noreferrer">
            ACS table <ArrowUpRight size={15} />
          </a>
        </div>
        <ElementTable />
        <p className="ref-note">
          Molar masses use the rounding on{" "}
          <a className="link" href={paperUrl("local", 2)} target="_blank" rel="noreferrer">
            page 2 of the 2026 Local Exam
          </a>
          . See{" "}
          <a
            className="link"
            href="https://ciaaw.org/abridged-atomic-weights.htm"
            target="_blank"
            rel="noreferrer"
          >
            CIAAW
          </a>{" "}
          for standard atomic weights and uncertainties.
        </p>
      </section>
      <div className="reference-body">
        <section id="formula" className="formula-panel">
          <h2 className="section-heading">From a formula to molar mass</h2>
          <FormulaLab />
        </section>
        <section id="constants">
          <h2 className="section-heading">Constants and conversions</h2>
          <div
            className="scroll-table"
            role="group"
            tabIndex={0}
            aria-label="Constants and unit reminders"
          >
            <table>
              <thead>
                <tr>
                  <th>Quantity</th>
                  <th>Value</th>
                  <th>Unit check</th>
                </tr>
              </thead>
              <tbody>
                {constants.map(([name, value, note]) => (
                  <tr key={value}>
                    <th scope="row">{name}</th>
                    <td>{value}</td>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section id="equations">
          <h2 className="section-heading">Equations on the exam sheet</h2>
          <p>
            The{" "}
            <a className="link" href={acs.reference} target="_blank" rel="noreferrer">
              ACS reference page
            </a>{" "}
            provides these three relations. In each one, use kelvin and natural logarithms.
          </p>
          <EquationList rows={supplied} />
        </section>
        <section>
          <h2 className="section-heading">Equations to know</h2>
          <p>
            These are useful for practice. Try to reconstruct each one from its units or definition
            before checking here.
          </p>
          <EquationList rows={recall} />
        </section>
      </div>
    </>
  );
}
