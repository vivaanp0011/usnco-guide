// Symbols and names use US spelling. The study values follow the rounding
// on p. 2 of the 2026 Local Exam. A dash in CIAAW's abridged table means that
// a mass number for one isotope is not an average atomic weight.
// https://ciaaw.org/abridged-atomic-weights.htm
// https://www.acs.org/education/olympiad/prepare-for-exams.html
const rows: [symbol: string, name: string, mass: string | null][] = [
  ["H", "Hydrogen", "1.008"],
  ["He", "Helium", "4.003"],
  ["Li", "Lithium", "6.941"],
  ["Be", "Beryllium", "9.012"],
  ["B", "Boron", "10.81"],
  ["C", "Carbon", "12.01"],
  ["N", "Nitrogen", "14.01"],
  ["O", "Oxygen", "16.00"],
  ["F", "Fluorine", "19.00"],
  ["Ne", "Neon", "20.18"],
  ["Na", "Sodium", "22.99"],
  ["Mg", "Magnesium", "24.31"],
  ["Al", "Aluminum", "26.98"],
  ["Si", "Silicon", "28.09"],
  ["P", "Phosphorus", "30.97"],
  ["S", "Sulfur", "32.07"],
  ["Cl", "Chlorine", "35.45"],
  ["Ar", "Argon", "39.95"],
  ["K", "Potassium", "39.10"],
  ["Ca", "Calcium", "40.08"],
  ["Sc", "Scandium", "44.96"],
  ["Ti", "Titanium", "47.88"],
  ["V", "Vanadium", "50.94"],
  ["Cr", "Chromium", "52.00"],
  ["Mn", "Manganese", "54.94"],
  ["Fe", "Iron", "55.85"],
  ["Co", "Cobalt", "58.93"],
  ["Ni", "Nickel", "58.69"],
  ["Cu", "Copper", "63.55"],
  ["Zn", "Zinc", "65.39"],
  ["Ga", "Gallium", "69.72"],
  ["Ge", "Germanium", "72.61"],
  ["As", "Arsenic", "74.92"],
  ["Se", "Selenium", "78.97"],
  ["Br", "Bromine", "79.90"],
  ["Kr", "Krypton", "83.80"],
  ["Rb", "Rubidium", "85.47"],
  ["Sr", "Strontium", "87.62"],
  ["Y", "Yttrium", "88.91"],
  ["Zr", "Zirconium", "91.22"],
  ["Nb", "Niobium", "92.91"],
  ["Mo", "Molybdenum", "95.95"],
  ["Tc", "Technetium", null],
  ["Ru", "Ruthenium", "101.1"],
  ["Rh", "Rhodium", "102.9"],
  ["Pd", "Palladium", "106.4"],
  ["Ag", "Silver", "107.9"],
  ["Cd", "Cadmium", "112.4"],
  ["In", "Indium", "114.8"],
  ["Sn", "Tin", "118.7"],
  ["Sb", "Antimony", "121.8"],
  ["Te", "Tellurium", "127.6"],
  ["I", "Iodine", "126.9"],
  ["Xe", "Xenon", "131.3"],
  ["Cs", "Cesium", "132.9"],
  ["Ba", "Barium", "137.3"],
  ["La", "Lanthanum", "138.9"],
  ["Ce", "Cerium", "140.1"],
  ["Pr", "Praseodymium", "140.9"],
  ["Nd", "Neodymium", "144.2"],
  ["Pm", "Promethium", null],
  ["Sm", "Samarium", "150.4"],
  ["Eu", "Europium", "152.0"],
  ["Gd", "Gadolinium", "157.3"],
  ["Tb", "Terbium", "158.9"],
  ["Dy", "Dysprosium", "162.5"],
  ["Ho", "Holmium", "164.9"],
  ["Er", "Erbium", "167.3"],
  ["Tm", "Thulium", "168.9"],
  ["Yb", "Ytterbium", "173.0"],
  ["Lu", "Lutetium", "175.0"],
  ["Hf", "Hafnium", "178.5"],
  ["Ta", "Tantalum", "180.9"],
  ["W", "Tungsten", "183.8"],
  ["Re", "Rhenium", "186.2"],
  ["Os", "Osmium", "190.2"],
  ["Ir", "Iridium", "192.2"],
  ["Pt", "Platinum", "195.1"],
  ["Au", "Gold", "197.0"],
  ["Hg", "Mercury", "200.6"],
  ["Tl", "Thallium", "204.4"],
  ["Pb", "Lead", "207.2"],
  ["Bi", "Bismuth", "209.0"],
  ["Po", "Polonium", null],
  ["At", "Astatine", null],
  ["Rn", "Radon", null],
  ["Fr", "Francium", null],
  ["Ra", "Radium", null],
  ["Ac", "Actinium", null],
  ["Th", "Thorium", "232.0"],
  ["Pa", "Protactinium", "231.0"],
  ["U", "Uranium", "238.0"],
  ["Np", "Neptunium", null],
  ["Pu", "Plutonium", null],
  ["Am", "Americium", null],
  ["Cm", "Curium", null],
  ["Bk", "Berkelium", null],
  ["Cf", "Californium", null],
  ["Es", "Einsteinium", null],
  ["Fm", "Fermium", null],
  ["Md", "Mendelevium", null],
  ["No", "Nobelium", null],
  ["Lr", "Lawrencium", null],
  ["Rf", "Rutherfordium", null],
  ["Db", "Dubnium", null],
  ["Sg", "Seaborgium", null],
  ["Bh", "Bohrium", null],
  ["Hs", "Hassium", null],
  ["Mt", "Meitnerium", null],
  ["Ds", "Darmstadtium", null],
  ["Rg", "Roentgenium", null],
  ["Cn", "Copernicium", null],
  ["Nh", "Nihonium", null],
  ["Fl", "Flerovium", null],
  ["Mc", "Moscovium", null],
  ["Lv", "Livermorium", null],
  ["Ts", "Tennessine", null],
  ["Og", "Oganesson", null],
];

const starts = [1, 3, 11, 19, 37, 55, 87];

function position(z: number) {
  const period = starts.filter((first) => first <= z).length;
  const offset = z - starts[period - 1] + 1;
  if (period >= 6 && offset >= 3 && offset <= 17) {
    // Display all 15 elements in each series on detached rows.
    return { period, group: null, row: period + 2, column: offset };
  }
  const group =
    period === 1 && z === 2
      ? 18
      : (period === 2 || period === 3) && offset >= 3
        ? offset + 10
        : period >= 6 && offset > 17
          ? offset - 14
          : offset;
  return { period, group, row: period, column: group };
}

export const elements = rows.map(([symbol, name, mass], index) => ({
  symbol,
  name,
  mass,
  number: index + 1,
  ...position(index + 1),
}));
export type ChemicalElement = (typeof elements)[number];

export function findElements(input: string) {
  const text = input
    .trim()
    .toLowerCase()
    .replace("aluminium", "aluminum")
    .replace("caesium", "cesium");
  if (!text) return elements;
  const exact = elements.filter(
    (e) => e.symbol.toLowerCase() === text || String(e.number) === text,
  );
  return [
    ...exact,
    ...elements.filter(
      (e) =>
        !exact.includes(e) &&
        (e.name.toLowerCase().startsWith(text) || e.symbol.toLowerCase().startsWith(text)),
    ),
  ];
}
