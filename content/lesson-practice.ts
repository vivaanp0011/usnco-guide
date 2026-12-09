/** Maps published lesson slugs to practice problem IDs for deep links. */
export const lessonPracticeIds: Record<string, string[]> = {
  "dynamic-equilibrium": ["eq-01", "eq-02", "eq-20"],
  "kc-and-kp": ["eq-03", "eq-13", "eq-14"],
  "reaction-quotient": ["eq-04", "eq-05", "eq-15"],
  "manipulating-k": ["eq-06", "eq-19"],
  "ice-tables": ["eq-07", "eq-08", "eq-18"],
  "approximation-checks": ["eq-09", "eq-16", "eq-18"],
  "le-chatelier": ["eq-10", "eq-11", "eq-12", "eq-17"],
  "rate-laws": ["kin-01", "kin-02", "kin-03", "kin-04", "kin-05", "kin-06", "kin-07", "kin-08"],
  "gibbs-spontaneity": ["thm-01", "thm-02", "thm-03", "thm-04", "thm-05", "thm-06", "thm-07", "thm-08"],
  "weak-acids": ["wac-01", "wac-02", "wac-03", "wac-04", "wac-05", "wac-06", "wac-07", "wac-08"],
  buffers: ["buf-01", "buf-02", "buf-03", "buf-04", "buf-05", "buf-06", "buf-07", "buf-08"],
  "acid-base-titrations": ["tit-01", "tit-02", "tit-03", "tit-04", "tit-05", "tit-06", "tit-07", "tit-08"],
  "solubility-ksp": ["ksp-01", "ksp-02", "ksp-03", "ksp-04", "ksp-05", "ksp-06", "ksp-07", "ksp-08"],
  "functional-groups": ["org-01", "org-02", "org-03", "org-04", "org-05", "org-06", "org-07", "org-08"],
  "lab-safety-error": ["lse-01", "lse-02", "lse-03", "lse-04", "lse-05", "lse-06"],
  "mole-map": ["mm-01", "mm-02", "mm-03", "mm-04", "mm-05", "mm-06", "mm-07"],
  "quantum-numbers": ["qn-01", "qn-02", "qn-03", "qn-04", "qn-05", "qn-06"],
  "solutions-conc": ["sc-01", "sc-02", "sc-04", "sc-05", "sc-06", "sc-07"],
  "periodic-trends": ["pt-01", "pt-02", "pt-03", "pt-04", "pt-05", "pt-06"],
  "lewis-vsepr": ["lv-01", "lv-02", "lv-03", "lv-04", "lv-05", "lv-06", "lv-07", "lv-08"],
  "ideal-gas": ["ig-01", "ig-02", "ig-03", "ig-04", "ig-05", "ig-06", "ig-07", "ig-08"],
  "phase-diagrams": ["pd-01", "pd-02", "pd-03", "pd-04", "pd-05", "pd-06", "pd-07", "pd-08"],
  "enthalpy-hess": ["eh-01", "eh-02", "eh-03", "eh-04", "eh-05", "eh-06", "eh-07", "eh-08"],
  "redox-balancing": ["rb-01", "rb-02", "rb-03", "rb-04", "rb-05", "rb-06", "rb-07", "rb-08"],
  "qualitative-cations": ["qc-01", "qc-02", "qc-03", "qc-04", "qc-05", "qc-06", "qc-07", "qc-08"],
  "org-mechanisms": ["orgm-01", "orgm-02", "orgm-03", "orgm-04", "orgm-05", "orgm-06", "orgm-07", "orgm-08"],
  nernst: ["nernst-01", "nernst-02", "nernst-03", "nernst-04", "nernst-05", "nernst-06", "nernst-07", "nernst-08"],
};

const lessonPracticeTopic: Record<string, string> = {
  "dynamic-equilibrium": "equilibrium",
  "kc-and-kp": "equilibrium",
  "reaction-quotient": "equilibrium",
  "manipulating-k": "equilibrium",
  "ice-tables": "equilibrium",
  "approximation-checks": "equilibrium",
  "le-chatelier": "equilibrium",
  "rate-laws": "kinetics",
  "gibbs-spontaneity": "thermo",
  "weak-acids": "acids",
  buffers: "acids",
  "acid-base-titrations": "acids",
  "solubility-ksp": "acids",
  "functional-groups": "organic",
  "lab-safety-error": "descriptive",
  "mole-map": "stoichiometry",
  "solutions-conc": "stoichiometry",
  "quantum-numbers": "atomic",
  "periodic-trends": "atomic",
  "lewis-vsepr": "bonding",
  "ideal-gas": "states",
  "phase-diagrams": "states",
  "enthalpy-hess": "thermo",
  "redox-balancing": "redox",
  "qualitative-cations": "descriptive",
  "org-mechanisms": "organic",
  "nernst": "redox",
};

const problemLessonSlug: Record<string, string> = {};
for (const [slug, ids] of Object.entries(lessonPracticeIds)) {
  for (const id of ids) {
    if (!problemLessonSlug[id]) problemLessonSlug[id] = slug;
  }
}

/** First published lesson that lists this problem in its practice set. */
export function lessonSlugForProblem(problemId: string): string | undefined {
  return problemLessonSlug[problemId];
}

export function practiceLinkForLesson(slug: string): string {
  const ids = lessonPracticeIds[slug];
  const topic = lessonPracticeTopic[slug] ?? "equilibrium";
  if (!ids?.length) return `/practice/${topic}`;
  if (ids.length === 1) return `/practice/${topic}#${ids[0]}`;
  return `/practice/${topic}?ids=${ids.join(",")}`;
}