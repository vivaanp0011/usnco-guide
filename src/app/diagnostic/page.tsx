import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { DiagnosticClient } from "./DiagnosticClient";

const title = "Free USNCO diagnostic test (13 questions)";
const description =
  "A 13-question USNCO diagnostic across stoichiometry, structure, equilibrium, acids, kinetics, and more, with a suggested place to start.";
const path = "/diagnostic";

export const metadata = pageMetadata({ title, description, path });

export default function DiagnosticPage() {
  return (
    <>
      <JsonLd data={pageLearningResource({ name: title, description, path, learningResourceType: "Quiz" })} />
      <DiagnosticClient />
    </>
  );
}