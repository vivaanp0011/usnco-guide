import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { ProgressClient } from "./ProgressClient";

const title = "Study progress by lesson";
const description =
  "USNCO Guide lessons by subject, from stoichiometry through organic chemistry. Reading progress and practice attempts stay in this browser.";
const path = "/progress";

// A personal, per-browser page: keep it out of search results but let crawlers follow its links.
export const metadata = {
  ...pageMetadata({ title, description, path }),
  robots: { index: false, follow: true },
};

export default function ProgressPage() {
  return (
    <div>
      <JsonLd data={pageLearningResource({ name: title, description, path })} />
      <header className="page-intro">
        <h1 className="page-title">My progress</h1>
        <p>
          Lessons, answers and saved problems stay in this browser. Use{" "}
          <a className="link" href="#backup">
            backup and transfer
          </a>{" "}
          to move them to another device.
        </p>
      </header>
      <ProgressClient />
    </div>
  );
}
