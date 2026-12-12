import { diagnosticQuestions } from "../../../content/problems/diagnostic";
import { Assessment } from "@/components/Assessment";

export function DiagnosticClient() {
  return <Assessment questions={diagnosticQuestions} diagnostic />;
}
