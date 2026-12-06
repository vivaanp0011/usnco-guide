/** Maps published lesson slugs to practice problem IDs for deep links. */
export const lessonPracticeIds: Record<string, string[]> = {
  "dynamic-equilibrium": ["eq-01", "eq-02", "eq-20"],
  "kc-and-kp": ["eq-03", "eq-13", "eq-14"],
  "reaction-quotient": ["eq-04", "eq-05", "eq-15"],
  "manipulating-k": ["eq-06", "eq-19"],
  "ice-tables": ["eq-07", "eq-08", "eq-18"],
  "approximation-checks": ["eq-09", "eq-16", "eq-18"],
  "le-chatelier": ["eq-10", "eq-11", "eq-12", "eq-17"],
  "lewis-vsepr": ["lv-01", "lv-02", "lv-03", "lv-04", "lv-05", "lv-06", "lv-07", "lv-08"],
  "ideal-gas": ["ig-01", "ig-02", "ig-03", "ig-04", "ig-05", "ig-06", "ig-07", "ig-08"],
  "phase-diagrams": ["pd-01", "pd-02", "pd-03", "pd-04", "pd-05", "pd-06", "pd-07", "pd-08"],
  "enthalpy-hess": ["eh-01", "eh-02", "eh-03", "eh-04", "eh-05", "eh-06", "eh-07", "eh-08"],
  "redox-balancing": ["rb-01", "rb-02", "rb-03", "rb-04", "rb-05", "rb-06", "rb-07", "rb-08"],
  "qualitative-cations": ["qc-01", "qc-02", "qc-03", "qc-04", "qc-05", "qc-06", "qc-07", "qc-08"],
};

const lessonPracticeTopic: Record<string, string> = {
  "dynamic-equilibrium": "equilibrium",
  "kc-and-kp": "equilibrium",
  "reaction-quotient": "equilibrium",
  "manipulating-k": "equilibrium",
  "ice-tables": "equilibrium",
  "approximation-checks": "equilibrium",
  "le-chatelier": "equilibrium",
  "lewis-vsepr": "bonding",
  "ideal-gas": "states",
  "phase-diagrams": "states",
  "enthalpy-hess": "thermo",
  "redox-balancing": "redox",
  "qualitative-cations": "descriptive",
};

export function practiceLinkForLesson(slug: string): string {
  const ids = lessonPracticeIds[slug];
  const topic = lessonPracticeTopic[slug] ?? "all";
  if (!ids?.length) return `/practice?topic=${topic}`;
  return `/practice?topic=${topic}&ids=${ids.join(",")}`;
}