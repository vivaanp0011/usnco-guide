import { pageMetadata } from "@/lib/seo";
import { CurriculumClient } from "./CurriculumClient";

export const metadata = pageMetadata({
  title: "Curriculum by subject",
  description:
    "USNCO Guide lessons organized by Foundations, Local Exam, and National Exam paths, from stoichiometry and atomic structure through equilibrium, acids, and organic chemistry.",
  path: "/curriculum",
});

export default function CurriculumPage() {
  return <CurriculumClient />;
}