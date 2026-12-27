import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PaperSession } from "./PaperSession";

export const metadata = pageMetadata({
  title: "USNCO practice test with timed answer sheet",
  path: "/practice/exam",
  description:
    "Take a released USNCO Local or National Part I paper with an optional timer. Flag questions, check your answers and plan a review by subject.",
});

export default function ExamPractice() {
  return (
    <div className="paper-practice">
      <Link className="more mb-5" href="/practice">
        <ArrowLeft size={16} />
        Problem bank
      </Link>
      <header className="page-intro">
        <h1 className="page-title">Past exam practice</h1>
        <p>
          Open an ACS paper in a separate tab or print it. Record your answers here, flag questions
          and get a breakdown by subject. This is an independent study tool.
        </p>
      </header>
      <PaperSession />
    </div>
  );
}
