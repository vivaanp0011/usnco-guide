import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedLessons, subjectAreas } from "../../content/curriculum";
import { modelNames } from "../../content/learning";
import { practiceTopicSummaries } from "@/lib/practice-bank";
import { StudyPaths } from "@/components/StudyPaths";
import { SubjectArt } from "@/components/SubjectArt";
import { EquilibriumModel } from "@/components/mdx/EquilibriumModel";
import { HomeContinue } from "./HomeContinue";
import { LocalExamCountdown } from "./LocalExamCountdown";
import { JsonLd } from "@/components/JsonLd";
import {
  defaultDescription,
  defaultTitle,
  jsonLdGraph,
  learningResourceNode,
  pageMetadata,
  websiteNode,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absolute: true,
});

const { total, topics } = practiceTopicSummaries();
const published = getPublishedLessons();

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          websiteNode(defaultDescription),
          learningResourceNode({ name: "USNCO Guide", description: defaultDescription, path: "/" }),
        ])}
      />
      <div className="site-width home-body">
        <section className="home-intro">
          <h1>Prepare for the U.S. National Chemistry Olympiad</h1>
          <div>
            <p className="hero-blurb">
              A free study guide with step-by-step lessons, interactive models, and worked
              solutions.
            </p>
            <HomeContinue />
            <LocalExamCountdown />
          </div>
          <figure className="hero-art">
            <Image
              src="/art/hero.webp"
              width={2400}
              height={1000}
              sizes="(max-width: 1280px) 94vw, 1200px"
              alt="Ball-and-stick models of molecules on a pale blue background"
              priority
            />
            <figcaption>
              Glucose, a 3d orbital, hexaamminecobalt(III), methane and sulfur hexafluoride, drawn
              from standard bond lengths and angles.
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="paths">
          <div className="home-heading">
            <h2 id="paths">Study paths</h2>
            <Link href="/lessons" className="more">
              All {published.length} lessons <ArrowRight size={16} />
            </Link>
          </div>
          <StudyPaths />
          <p className="mt-5">
            <Link href="/how-to-study-for-usnco" className="more">
              How to study for the USNCO Local Exam <ArrowRight size={16} />
            </Link>
          </p>
        </section>

        <section className="home-model" aria-labelledby="try-a-model">
          <div>
            <h2 id="try-a-model">Move the slider before you read the answer</h2>
            <p>
              {Object.keys(modelNames).length} lessons include a model you can control. In this one,
              A turns into B and back again. Predict where the two lines settle, then change K.
            </p>
            <Link href="/lessons/dynamic-equilibrium" className="more">
              Read the equilibrium lesson <ArrowRight size={16} />
            </Link>
            <Link href="/resources#models" className="more">
              See every model <ArrowRight size={16} />
            </Link>
          </div>
          <EquilibriumModel />
        </section>

        <section aria-labelledby="practice">
          <div className="home-heading">
            <h2 id="practice">Subjects</h2>
            <Link href="/practice" className="more">
              All {total} problems <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="subject-list">
            {topics.map((topic) => (
              <li key={topic.id}>
                <SubjectArt id={topic.id} sizes="112px" />
                <div>
                  <h3>{topic.shortLabel}</h3>
                  <p>{subjectAreas.find((s) => s.id === topic.id)?.description}</p>
                  <p className="subject-links">
                    <Link href={"/lessons#lessons-" + topic.id}>
                      {published.filter((l) => l.subjectAreaId === topic.id).length} lessons
                      <span className="sr-only"> in {topic.shortLabel}</span>
                    </Link>
                    <Link href={"/practice/" + topic.id}>
                      {topic.count} problems
                      <span className="sr-only"> in {topic.shortLabel}</span>
                    </Link>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="exam-practice">
          <div className="home-heading">
            <h2 id="exam-practice">Get ready for exam day</h2>
          </div>
          <div className="practice-modes">
            <Link href="/practice/review">
              Mixed review
              <small>Five questions from different topics. Missed problems come back.</small>
            </Link>
            <Link href="/practice/exam">
              Past exams<small>Take a released ACS paper with a timer and answer sheet.</small>
            </Link>
            <Link href="/practice/written">
              Written practice<small>Write a full solution, then score each step.</small>
            </Link>
            <Link href="/reference">
              Reference<small>Periodic table, molar masses, constants and equations.</small>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
