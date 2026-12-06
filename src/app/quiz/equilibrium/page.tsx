import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { EquilibriumQuizClient } from "./EquilibriumQuizClient";

const title = "Equilibrium mastery quiz";
const description =
  "A short chemical equilibrium quiz for the USNCO National Exam, covering K, Q, ICE tables, and Le Châtelier. Score stays in this browser.";
const path = "/quiz/equilibrium";

export const metadata = pageMetadata({ title, description, path });

export default function EquilibriumQuizPage() {
  return (
    <>
      <JsonLd data={pageLearningResource({ name: title, description, path, learningResourceType: "Quiz" })} />
      <EquilibriumQuizClient />
    </>
  );
}