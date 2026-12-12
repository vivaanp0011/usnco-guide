// Idealized teaching models. Times are in seconds and concentrations in mol/L.

/** Integrated rate law for disappearance of one species, expressed using its initial half-life. */
export function remainingFraction(order: number, halfLives: number) {
  if (order === 0) return Math.max(1 - halfLives / 2, 0);
  if (order === 1) return 2 ** -halfLives;
  return 1 / (1 + halfLives);
}

/** Elementary A ⇌ B, total concentration 1 M. kr = 0.2 s⁻¹ and kf = K kr. */
export function reversiblePair(initialB: number, k: number, t: number, speed: number) {
  const kr = 0.2 * speed;
  const kf = k * kr;
  const target = k / (1 + k);
  const b = target + (initialB - target) * Math.exp(-(kf + kr) * t);
  return { a: 1 - b, b, forward: kf * (1 - b), reverse: kr * b };
}

/** 25 mL of 0.100 M monoprotic HA with 0.100 M NaOH, 25 °C. */
export function titrationPH(baseMl: number, pKa: number) {
  const ka = 10 ** -pKa;
  const totalAcid = (0.1 * 25) / (25 + baseMl);
  const sodium = (0.1 * baseMl) / (25 + baseMl);
  let lo = 0,
    hi = 14;
  // Charge imbalance [H+] + [Na+] - [OH-] - [A-] decreases monotonically with pH.
  for (let i = 0; i < 55; i++) {
    const mid = (lo + hi) / 2;
    const h = 10 ** -mid;
    if (h + sodium - 1e-14 / h - (totalAcid * ka) / (h + ka) > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Both half-cells use Cu²⁺/Cu. Signed voltmeter reading, positive lead on the right. */
export function concentrationCell(left: number, right: number) {
  return (0.05916 / 2) * Math.log10(right / left);
}

export function hydrogenLine(initial: number, final: number) {
  const ev = 13.6 * (1 / final ** 2 - 1 / initial ** 2);
  return { ev, nm: 1240 / ev };
}

/** Fill degenerate orbitals singly before pairing. */
export function occupancy(boxes: number, electrons: number) {
  return Array.from(
    { length: boxes },
    (_, i) => Number(electrons > i) + Number(electrons > i + boxes),
  );
}

/** Valence MO occupations for O₂ and its ions. The 2s pair cancels in bond order. */
export function oxygenIon(charge: number) {
  const piStar = occupancy(2, 2 - charge);
  return { piStar, unpaired: piStar.filter((e) => e === 1).length, order: 2 + charge / 2 };
}

export function octahedral(d: number, strong: boolean) {
  const lower = strong ? Math.min(d, 6) : Math.min(d, 3) + Math.max(0, Math.min(d - 5, 3));
  const t2g = occupancy(3, lower),
    eg = occupancy(2, d - lower);
  return { t2g, eg, unpaired: [...t2g, ...eg].filter((e) => e === 1).length };
}

/** Signed strong acid excess in mol/L. Include water at 25 °C, ideal solution. */
export function strongAcidPH(excess: number) {
  const major = (Math.abs(excess) + Math.hypot(excess, 2e-7)) / 2;
  const p = -Math.log10(major);
  return excess < 0 ? 14 - p : p;
}

/** One mole of an idealized solid at 250 K, melting at 300 K.
 * Heat capacities are 40 and 60 J/(mol K). The fusion enthalpy is 6 kJ/mol.
 */
export function heatingState(heatKJ: number) {
  if (heatKJ < 2) return { temperature: 250 + heatKJ / 0.04, liquid: 0 };
  if (heatKJ <= 8) return { temperature: 300, liquid: (heatKJ - 2) / 6 };
  return { temperature: 300 + (heatKJ - 8) / 0.06, liquid: 1 };
}

/** Steady state for A + B ⇌ I and I → P with fixed reactant concentrations. */
export function competingPaths(back: number, onward: number) {
  const formation = 0.0004; // mol L⁻¹ s⁻¹
  const intermediate = formation / (back + onward);
  return {
    formation,
    intermediate,
    productRate: onward * intermediate,
    returnRate: back * intermediate,
    fraction: onward / (back + onward),
  };
}

/** An ideal tetrahedral chair. Carbon indices 0..5 correspond to C1..C6.
 * Alternating heights give each neighboring bond a vertical component
 * of one third of its length, opposite the axial unit vector.
 */
export function chairSite(index: number, flipped: boolean, up: boolean) {
  const angle = Math.PI - (index * Math.PI) / 3;
  const x = Math.cos(angle),
    y = Math.sin(angle);
  const sign = (index % 2 === 0) !== flipped ? 1 : -1;
  const z = sign / (4 * Math.SQRT2);
  const axial = (sign === 1) === up;
  const radial = axial ? 0 : Math.sqrt(8) / 3;
  return { x, y, z, axial, dx: radial * x, dy: radial * y, dz: axial ? sign : -sign / 3 };
}
