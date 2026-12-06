import { pageMetadata } from "@/lib/seo";
import { EquilibriumQuizClient } from "./EquilibriumQuizClient";

export const metadata = pageMetadata({
  title: "Equilibrium mastery quiz",
  description:
    "A short chemical equilibrium quiz for the USNCO National Exam, covering K, Q, ICE tables, and Le Châtelier. Score stays in this browser.",
  path: "/quiz/equilibrium",
});

export default function EquilibriumQuizPage() {
  return <EquilibriumQuizClient />;
}