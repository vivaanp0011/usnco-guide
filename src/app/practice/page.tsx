import { Suspense } from "react";
import { PracticeClient } from "./PracticeClient";

export const metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <Suspense fallback={<p className="text-neutral-600">Loading practice bank…</p>}>
      <PracticeClient />
    </Suspense>
  );
}