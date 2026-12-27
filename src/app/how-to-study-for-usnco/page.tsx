import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLessonBySlug } from "../../../content/curriculum";
import { papers } from "../../../content/exam-practice";
import { examCycle2027, nationalExamFormat } from "../../../content/resources";
import {
  studyPlanDescription,
  studyPlanPath,
  studyPlanTitle,
  studyPlanWeeks,
} from "../../../content/study-plan";
import { site } from "../../../content/site";
import { JsonLd } from "@/components/JsonLd";
import { practiceTopicSummaries } from "@/lib/practice-bank";
import { breadcrumbList, jsonLdGraph, learningResourceNode, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: studyPlanTitle,
  description: studyPlanDescription,
  path: studyPlanPath,
});

const [, localQuestions, localMinutes] = nationalExamFormat[0];
const { topics } = practiceTopicSummaries();

function hours(slugs: string[]): number {
  const minutes = slugs.reduce((n, slug) => n + (getLessonBySlug(slug)?.estimatedMinutes ?? 0), 0);
  return Math.round((minutes / 60) * 2) / 2;
}

export default function HowToStudyPage() {
  return (
    <article className="info-page">
      <JsonLd
        data={jsonLdGraph([
          learningResourceNode({
            name: studyPlanTitle,
            description: studyPlanDescription,
            path: studyPlanPath,
          }),
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: studyPlanTitle, path: studyPlanPath },
          ]),
        ])}
      />

      <header className="page-intro">
        <h1 className="page-title">{studyPlanTitle}</h1>
        <p>
          Take a released ACS paper under time, sort what you missed by topic, study those topics,
          then test yourself again. The Local Exam has {localQuestions} to finish in {localMinutes}{" "}
          minutes, and the 2027 window is {examCycle2027.localWindow}.
        </p>
      </header>

      <section>
        <h2 className="section-heading">Start with what you can already do</h2>
        <p>
          The{" "}
          <Link href="/diagnostic" className="link">
            13-question diagnostic
          </Link>{" "}
          suggests where to begin. A full paper tells you more, so week 1 has one. A low first score
          is useful: it shows where your study time will count.
        </p>
      </section>

      <section>
        <h2 className="section-heading">The 8-week plan</h2>
        <p>
          For the 2027 window, week 1 starts on January 2. Hours count lesson time with practice and
          leave out timed papers. Some lessons come from the National path because the Local Exam
          also asks about those topics.
        </p>
        <div className="scroll-table">
          <table>
            <thead>
              <tr>
                <th>Week</th>
                <th>Lessons</th>
                <th>Practice</th>
              </tr>
            </thead>
            <tbody>
              {studyPlanWeeks.map((week, index) => (
                <tr key={week.focus}>
                  <td>
                    <strong>
                      {index + 1}. {week.focus}
                    </strong>
                    {week.lessons.length > 0 && <div>About {hours(week.lessons)} hours</div>}
                  </td>
                  <td>
                    {week.lessons.length === 0 ? (
                      "Reread the lessons behind your misses"
                    ) : (
                      <ul>
                        {week.lessons.map((slug) => (
                          <li key={slug}>
                            <Link href={"/lessons/" + slug} className="link">
                              {getLessonBySlug(slug)?.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                  <td>
                    <ul>
                      {week.paper && (
                        <li>
                          <Link href={"/practice/exam?paper=" + week.paper} className="link">
                            Timed {papers[week.paper].label} paper
                          </Link>
                        </li>
                      )}
                      {week.practice.map((id) => (
                        <li key={id}>
                          <Link href={"/practice/" + id} className="link">
                            {topics.find((topic) => topic.id === id)?.shortLabel} problems
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="section-heading">How to review a missed question</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Solve it again without the key, and write each step down.</li>
          <li>Name what went wrong: an idea you didn’t know, a setup, arithmetic or time.</li>
          <li>Study the matching lesson, then solve a different problem on the same idea.</li>
          <li>
            Come back a few days later in a{" "}
            <Link href="/practice/review" className="link">
              mixed set
            </Link>
            .
          </li>
        </ol>
      </section>

      <section>
        <h2 className="section-heading">If you have less than 8 weeks</h2>
        <p>
          Do week 1 first. Then pick the weeks that cover most of what you missed, and keep week 8
          for a full paper shortly before your exam date.
        </p>
      </section>

      <section>
        <h2 className="section-heading">After the Local Exam</h2>
        <p>
          If your section nominates you, move to the{" "}
          <Link href="/study/national" className="link">
            National Exam study plan
          </Link>{" "}
          and{" "}
          <Link href="/practice/written" className="link">
            written practice with partial credit
          </Link>
          .
        </p>
      </section>

      <p className="text-ui-meta text-muted-foreground mt-9">
        This is a suggested order from {site.name}, a free guide maintained by {site.author} and
        independent of the American Chemical Society.{" "}
        <Link href="/about" className="link">
          How the guide is written and checked
        </Link>
        .
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <Link className="action main" href="/diagnostic">
          Take the diagnostic <ArrowRight size={16} />
        </Link>
        <Link className="action" href="/usnco-2027">
          2027 dates and registration
        </Link>
      </div>
    </article>
  );
}
