import { Suspense } from "react";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PracticeClient } from "./PracticeClient";
import { PracticeTopics, practiceTopicSummaries } from "./PracticeTopics";

const { total } = practiceTopicSummaries();

export const metadata = pageMetadata({
  title: "Practice problems by subject",
  description:
    "USNCO practice by subject — stoichiometry, equilibrium, acids and solubility, thermodynamics, kinetics, redox, and organic chemistry — with hints and worked solutions.",
  path: "/practice",
});

export default function PracticePage() {
  return (
    <div>
      <h1 className="page-title">Practice</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        {total} problems with hints, grading where applicable, and worked solutions.{" "}
        <Link href="/quiz/equilibrium" className="link">
          Equilibrium quiz
        </Link>
      </p>
      <PracticeTopics />
      <Suspense fallback={<p className="mt-8 text-muted-foreground">Loading practice bank…</p>}>
        <PracticeClient />
      </Suspense>
    </div>
  );
}