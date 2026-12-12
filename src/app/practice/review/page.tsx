import { JsonLd } from "@/components/JsonLd";
import { pageLearningResource, pageMetadata } from "@/lib/seo";
import { ReviewClient } from "./ReviewClient";

const title = "Mixed chemistry review";
const description =
  "Practice five USNCO questions from different subjects with hints and worked solutions. Revisit missed problems and check your recall.";
const path = "/practice/review";

export const metadata = pageMetadata({ title, description, path });

export default function ReviewPage() {
  return (
    <>
      <JsonLd
        data={pageLearningResource({
          name: title,
          description,
          path,
          learningResourceType: "Quiz",
        })}
      />
      <ReviewClient />
    </>
  );
}
