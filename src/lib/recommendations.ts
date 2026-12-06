import { lessons } from "../../content/curriculum";

const topicToLessons: Record<string, string[]> = {
  stoichiometry: ["mole-map", "solutions-conc"],
  atomic: ["quantum-numbers", "periodic-trends"],
  bonding: ["lewis-vsepr"],
  states: ["ideal-gas"],
  thermo: ["enthalpy-hess", "gibbs-spontaneity"],
  kinetics: ["rate-laws"],
  equilibrium: [
    "dynamic-equilibrium",
    "kc-and-kp",
    "reaction-quotient",
    "ice-tables",
    "le-chatelier",
  ],
  acids: ["weak-acids", "buffers"],
  redox: ["redox-balancing", "nernst"],
  descriptive: ["lab-safety-error", "qualitative-cations"],
  organic: ["functional-groups", "org-mechanisms"],
};

export function recommendLessonsForTopic(topic: string, limit = 3): string[] {
  const slugs = topicToLessons[topic] ?? [];
  return slugs
    .filter((slug) => {
      const l = lessons.find((x) => x.slug === slug);
      return l?.status === "published";
    })
    .slice(0, limit);
}