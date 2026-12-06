import { subjectAreas } from "../../content/curriculum";
import type { Difficulty, ExamFocus, ProblemType } from "./types";
import { difficultyRubric } from "./difficulty";

const topicTitles = new Map(subjectAreas.map((s) => [s.id, s.title]));

const topicAliases: Record<string, string> = {
  equilibrium: "Chemical equilibrium",
  stoichiometry: "Stoichiometry and solutions",
  thermo: "Thermodynamics",
  kinetics: "Chemical kinetics",
  acids: "Acids, bases, and solubility",
  redox: "Redox and electrochemistry",
  organic: "Organic chemistry",
  descriptive: "Descriptive chemistry",
  atomic: "Atomic structure",
  bonding: "Bonding and structure",
  states: "States of matter",
};

export function topicLabel(topicId: string): string {
  return topicTitles.get(topicId) ?? topicAliases[topicId] ?? topicId.replace(/-/g, " ");
}

export function difficultyLabel(d: Difficulty): string {
  const short: Record<Difficulty, string> = {
    1: "Introductory",
    2: "Routine",
    3: "Standard",
    4: "Challenging",
    5: "Advanced",
  };
  return short[d];
}

export function difficultyTitle(d: Difficulty): string {
  return `${difficultyLabel(d)} (${difficultyRubric[d]})`;
}

export function problemFormatLabel(type: ProblemType): string {
  return type === "mc" ? "Multiple choice" : "Number answer";
}

export function examFocusLabel(focus: ExamFocus): string {
  const map: Record<ExamFocus, string> = {
    foundations: "Foundations",
    local: "Local Exam",
    national: "National Exam",
    both: "Local and National",
  };
  return map[focus];
}

export function searchResultTypeLabel(type: "lesson" | "problem" | "unit"): string {
  if (type === "lesson") return "Lesson";
  if (type === "problem") return "Practice problem";
  return "Unit";
}