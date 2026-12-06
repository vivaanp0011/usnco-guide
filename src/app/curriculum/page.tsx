import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { CurriculumClient } from "./CurriculumClient";

const title = "Curriculum by subject";
const description =
  "USNCO lessons by Foundations, Local Exam, and National Exam paths, from stoichiometry through acids, redox, and organic chemistry.";
const path = "/curriculum";

export const metadata = pageMetadata({ title, description, path });

export default function CurriculumPage() {
  return (
    <>
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <CurriculumClient />
    </>
  );
}