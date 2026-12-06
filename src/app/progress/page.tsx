import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { ProgressCatalog } from "./ProgressCatalog";
import { ProgressClient } from "./ProgressClient";

const title = "Study progress by lesson";
const description =
  "USNCO Guide lessons by subject, from stoichiometry through organic chemistry. Reading progress and practice attempts stay in this browser.";
const path = "/progress";

export const metadata = pageMetadata({ title, description, path });

export default function ProgressPage() {
  return (
    <div>
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <header className="border-b border-border pb-6">
        <h1 className="page-title">My progress</h1>
        <p className="mt-3 max-w-2xl text-prose text-muted-foreground">
          Lessons you mark as read, graded practice attempts, bookmarks, and diagnostic results are
          saved automatically in this browser—no account required. Download a backup JSON anytime to
          transfer progress to another device.
        </p>
      </header>
      <ProgressClient />
      <ProgressCatalog />
    </div>
  );
}