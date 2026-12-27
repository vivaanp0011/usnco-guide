"use client";

import { useEffect, useRef, useState } from "react";
import { List, ChevronDown, ArrowUpRight } from "lucide-react";
import { LessonActions } from "@/app/lessons/[slug]/LessonActions";
import { useProgress } from "@/components/ProgressProvider";
import { lessonPracticeIds } from "../../../content/lesson-practice";

type Item = { id: string; text: string };

export function LessonOnThisPage({ slug, sections }: { slug: string; sections: Item[] }) {
  const [current, setCurrent] = useState("");
  const compact = useRef<HTMLDetailsElement>(null);
  const { progress } = useProgress();
  const problems = lessonPracticeIds[slug] ?? [];
  const solved = problems.filter((id) => progress.problemAttempts[id]?.lastCorrect).length;

  useEffect(() => {
    const sectionsInPage = sections.map((item) => document.getElementById(item.id));
    let frame = 0;
    function update() {
      frame = 0;
      let id = "";
      for (const h of sectionsInPage) {
        if (h && h.getBoundingClientRect().top <= 150) id = h.id;
      }
      setCurrent(id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  const links = (
    <ol className="lesson-toc">
      {sections.map((item) => (
        <li key={item.id}>
          <a
            href={"#" + item.id}
            aria-current={item.id === current ? "location" : undefined}
            onClick={() => {
              if (compact.current) compact.current.open = false;
            }}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label="On this page" className="reader-nav no-print">
      <details ref={compact} className="compact-nav">
        <summary>
          <List size={17} /> On this page <ChevronDown className="ml-auto" size={16} />
        </summary>
        {links}
      </details>
      <div className="wide-nav">
        <p className="nav-label">On this page</p>
        {links}
        <div className="rail-progress">
          <a href="#practice" className="flex justify-between text-sm font-semibold">
            Practice{" "}
            <span>
              {solved} / {problems.length}
            </span>
          </a>
          <div className="meter">
            <span style={{ width: (solved / problems.length) * 100 + "%" }} />
          </div>
          <LessonActions slug={slug} />
          <a className="more mt-4" href="/reference" target="_blank" rel="noreferrer">
            Chemistry reference <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </nav>
  );
}
