import { pageMetadata } from "@/lib/seo";
import { DiagnosticClient } from "./DiagnosticClient";

export const metadata = pageMetadata({
  title: "13-question diagnostic",
  description:
    "A 13-question USNCO diagnostic across stoichiometry, structure, equilibrium, acids, kinetics, and more, with a suggested place to start.",
  path: "/diagnostic",
});

export default function DiagnosticPage() {
  return <DiagnosticClient />;
}