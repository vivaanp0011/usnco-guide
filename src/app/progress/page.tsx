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
      <h1 className="page-title">My progress</h1>
      <p className="mt-2 max-w-2xl text-ui text-muted-foreground">
        Progress is saved in this browser only, for this site address. A new web address would not
        include it. Export a backup before clearing site data, switching devices, or if this site
        moves. Marking a lesson as read does not mean you have mastered its practice problems.
      </p>
      <ProgressClient />
      <ProgressCatalog />
    </div>
  );
}