import { getPublishedLessons, subjectAreas, units } from "../../content/curriculum";
import { modelNames, objectives } from "../../content/learning";
import { lessonKeywords } from "../../content/lesson-keywords";
import { writtenIndex } from "../../content/written-index";
import { practiceProblems, practiceProblemHref } from "./practice-bank";
import { problemTitle } from "./problem-display";
import { searchText } from "./search-text";

export interface SearchResult {
  id: string;
  type: "lesson" | "problem" | "unit" | "written" | "tool";
  title: string;
  href: string;
  snippet: string;
}

const tools = [
  ["/diagnostic", "Diagnostic", "Get a study plan from 13 questions"],
  ["/practice/exam", "Past exam practice", "Timed answer sheets for released papers"],
  ["/practice/written", "Written practice", "National Part II exercises and scoring guides"],
  ["/practice/review", "Mixed review", "Five questions from different subjects"],
  ["/practice?difficulty=5", "Advanced problems", "Combine ideas in National Exam questions"],
  ["/quiz/equilibrium", "Equilibrium quiz", "Check your understanding of equilibrium"],
  ["/usnco-2027", "2027 exam dates", "Registration and exam format"],
  [
    "/reference#elements",
    "Periodic table",
    "Search all 118 elements by name, atomic number or chemical symbol",
  ],
  [
    "/reference#formula",
    "Molar mass calculator",
    "Count atoms in a formula with parentheses, brackets and hydrates",
  ],
  [
    "/reference#constants",
    "Constants and conversions",
    "Gas constant, Avogadro, Faraday, Planck, light speed, pressure and temperature",
  ],
  [
    "/reference#equations",
    "Chemistry equations",
    "USNCO formula sheet with units, examples and reminders",
  ],
  ["/resources", "Study resources", "Interactive models, ACS past papers and reference data"],
  ["/progress", "My progress", "Saved problems, results and backups"],
];

function index(result: SearchResult, keywords = "") {
  return {
    result,
    title: searchText(result.title),
    text: searchText([result.title, result.snippet, keywords].join(" ")),
  };
}

// Imported on first opening the dialog. Keep assessment questions out of results.
const entries = [
  ...getPublishedLessons().map((lesson) =>
    index(
      {
        id: "lesson-" + lesson.slug,
        type: "lesson",
        title: lesson.title,
        href: "/lessons/" + lesson.slug,
        snippet:
          subjectAreas.find((s) => s.id === lesson.subjectAreaId)?.title ?? lesson.subjectAreaId,
      },
      [
        lesson.slug,
        objectives[lesson.slug],
        modelNames[lesson.slug],
        lessonKeywords[lesson.slug],
      ].join(" "),
    ),
  ),
  ...tools.map(([href, title, snippet]) => index({ id: href, type: "tool", title, href, snippet })),
  ...writtenIndex.map((row) =>
    index({
      id: "written-" + row.slug,
      type: "written",
      title: row.title,
      href: "/practice/written/" + row.slug,
      snippet: row.focus,
    }),
  ),
  ...units.map((unit) =>
    index({
      id: "unit-" + unit.id,
      type: "unit",
      title: unit.title,
      href: "/curriculum#" + unit.id,
      snippet: unit.description,
    }),
  ),
  ...practiceProblems.map((p) =>
    index(
      {
        id: "problem-" + p.id,
        type: "problem",
        title: problemTitle(p),
        href: practiceProblemHref(p.topic, p.id),
        snippet: p.id + " · " + p.topic,
      },
      [p.question, ...p.topics].join(" "),
    ),
  ),
];

export function searchContent(query: string, limit = 30): SearchResult[] {
  const q = searchText(query.slice(0, 120));
  if (q.length < 2) return [];
  const terms = q.split(" ");
  return entries
    .filter((row) => terms.every((t) => row.text.includes(t)))
    .map(({ result, title }) => {
      const score =
        result.id === "problem-" + q || title === q
          ? 0
          : title.startsWith(q) && result.type !== "problem"
            ? 1
            : result.type === "lesson" && title.includes(q)
              ? 2
              : result.type === "lesson" || result.type === "tool"
                ? 3
                : result.id.startsWith("problem-" + q) || title.includes(q)
                  ? 4
                  : 5;
      return { result, score };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((row) => row.result);
}
