/** Only short labels ship with search, saved progress and the practice directory. */
export const writtenIndex = [
  {
    slug: "two-endpoints",
    title: "An acid with two endpoints",
    focus: "Titration curves and buffer equilibria",
    minutes: 14,
  },
  {
    slug: "fading-dye",
    title: "A fading dye with a persistent color",
    focus: "Absorbance, initial rates and mechanism",
    minutes: 13,
  },
  {
    slug: "silver-complex",
    title: "Measuring a complex with a voltmeter",
    focus: "Electrochemistry and formation constants",
    minutes: 15,
  },
  {
    slug: "ionic-crystal",
    title: "Reading an ionic crystal",
    focus: "Unit cells, density and charge balance",
    minutes: 13,
  },
  {
    slug: "gas-at-equilibrium",
    title: "A pressure change with two causes",
    focus: "Gas equilibria and reaction enthalpy",
    minutes: 15,
  },
  {
    slug: "four-alcohols",
    title: "Four alcohols and a rotation",
    focus: "Isomers, stereochemistry and optical purity",
    minutes: 12,
  },
] as const;

export type WrittenSlug = (typeof writtenIndex)[number]["slug"];
export const writtenPartCount = 4;
export const responseLimit = 1400;
