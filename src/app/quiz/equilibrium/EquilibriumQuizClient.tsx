import { equilibriumQuizQuestions } from "../../../../content/problems/equilibrium-quiz";
import { Assessment } from "@/components/Assessment";

export function EquilibriumQuizClient() {
  return <Assessment questions={equilibriumQuizQuestions} />;
}
