import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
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
      <header className="page-intro">
        <p className="eyebrow">Study record</p>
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
