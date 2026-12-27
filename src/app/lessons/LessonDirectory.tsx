"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { subjectAreas } from "../../../content/curriculum";
import { containsTerms } from "@/lib/search-text";
import { lessonKeywords } from "../../../content/lesson-keywords";
import { modelNames, objectives } from "../../../content/learning";
import { LessonList, ListNav } from "@/components/LessonList";
import { SubjectArt } from "@/components/SubjectArt";
import { useProgress } from "@/components/ProgressProvider";
import { subjectShortLabel } from "@/lib/labels";
import { pathNavLabels, studySequence } from "@/lib/study-paths";

export function LessonDirectory() {
  const { progress } = useProgress();
  const [path, setPath] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const needle = search.trim();
  const groups = subjectAreas
    .map((subject) => ({
      subject,
      rows: studySequence.filter((l) => {
        if (l.subjectAreaId !== subject.id || (path && l.path !== path)) return false;
        if (filter === "models" && !modelNames[l.slug]) return false;
        if (filter === "unread" && progress.completedLessons.includes(l.slug)) return false;
        return (
          !needle ||
          containsTerms(
            [
              l.title,
              l.slug,
              subject.title,
              objectives[l.slug],
              modelNames[l.slug],
              lessonKeywords[l.slug],
            ].join(" "),
            needle,
          )
        );
      }),
    }))
    .filter((g) => g.rows.length);
  const count = groups.reduce((n, g) => n + g.rows.length, 0);
  return (
    <>
      <div className="filter-row no-print">
        <label className="filter-search">
          <Search size={18} />
          <input
            className="ui-input"
            aria-label="Search lessons"
            placeholder="Find a lesson or concept"
            type="search"
            maxLength={120}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Study path"
          className="ui-input"
          value={path}
          onChange={(e) => setPath(e.target.value)}
        >
          <option value="">All study paths</option>
          {Object.entries(pathNavLabels).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <select
          aria-label="Lesson filter"
          className="ui-input"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All lessons</option>
          <option value="models">With a model</option>
          <option value="unread">Unfinished</option>
        </select>
      </div>
      <div className="result-line">
        <p role="status">
          {count} of {studySequence.length} lessons
        </p>
        {(search || path || filter) && (
          <button
            className="more"
            onClick={() => {
              setSearch("");
              setPath("");
              setFilter("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {count ? (
        <div className="directory">
          <ListNav
            label="Subjects"
            links={groups.map(({ subject, rows }) => ({
              id: "lessons-" + subject.id,
              name: subjectShortLabel(subject.id),
              count: rows.length,
            }))}
          />
          <div className="chapter-list">
            {groups.map(({ subject, rows }) => (
              <section id={"lessons-" + subject.id} key={subject.id}>
                <div className="group-heading">
                  <SubjectArt id={subject.id} sizes="72px" />
                  <h2 className="section-heading">{subjectShortLabel(subject.id)}</h2>
                  <Link href={"/practice/" + subject.id} className="more">
                    Practice <span className="sr-only">{subject.title}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
                <LessonList rows={rows} showPath />
              </section>
            ))}
          </div>
        </div>
      ) : (
        <p className="empty-state">No lessons match. Try a shorter search or clear the filters.</p>
      )}
    </>
  );
}
