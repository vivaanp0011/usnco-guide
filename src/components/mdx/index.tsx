import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { BookOpen, ChevronDown, PenLine } from "lucide-react";
import { UnderstandingCheck, NumericCheck } from "./UnderstandingCheck";
import { WeakAcidTitrationCurve } from "./WeakAcidTitrationCurve";
import { MoleculeModel } from "./MoleculeModel";
import { OrbitalModel } from "./OrbitalModel";
import { GasModel } from "./GasModel";
import { PhaseMap } from "./PhaseMap";
import { ShapeModel } from "./ShapeModel";
import { RateModel } from "./RateModel";
import { EquilibriumModel } from "./EquilibriumModel";
import { CellModel } from "./CellModel";
import { FreezingModel } from "./FreezingModel";
import { HydrogenModel } from "./HydrogenModel";
import { DiatomicModel } from "./DiatomicModel";
import { CrystalFieldModel } from "./CrystalFieldModel";
import { LatticeModel } from "./LatticeModel";
import { BarrierModel } from "./BarrierModel";
import { NeutralizationModel } from "./NeutralizationModel";
import { FischerModel } from "./FischerModel";

import { ChairModel } from "./ChairModel";
import { PathwayModel } from "./PathwayModel";
import { HeatingCurve } from "./HeatingCurve";

function Worked({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="worked">
      <div className="activity-label">
        <BookOpen size={16} /> Worked example
      </div>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Reveal({ prompt, children }: { prompt: string; children: ReactNode }) {
  return (
    <section className="reveal">
      <div className="activity-label">
        <PenLine size={16} /> Your turn
      </div>
      <p>{prompt}</p>
      <details>
        <summary>
          Compare your reasoning <ChevronDown size={16} />
        </summary>
        {children}
      </details>
    </section>
  );
}

export const mdxComponents: MDXComponents = {
  UnderstandingCheck,
  NumericCheck,
  Worked,
  Reveal,
  WeakAcidTitrationCurve,
  ChairModel,
  PathwayModel,
  HeatingCurve,
  NeutralizationModel,
  FischerModel,
  LatticeModel,
  BarrierModel,
  DiatomicModel,
  CrystalFieldModel,
  FreezingModel,
  HydrogenModel,
  CellModel,
  RateModel,
  EquilibriumModel,
  GasModel,
  PhaseMap,
  ShapeModel,
  MoleculeModel,
  OrbitalModel,
  table: ({ "aria-label": label, ...props }) => (
    <div className="scroll-table" tabIndex={0} role="group" aria-label={label ?? "Data table"}>
      <table {...props} />
    </div>
  ),
  a: ({ href, ...props }) => (
    <a
      href={href}
      className="link"
      {...(href?.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  ),
};
