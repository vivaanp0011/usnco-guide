import type { WrittenSlug } from "../../content/written-index";

export type LessonStatus = "published" | "planned";
export type PathId = "foundations" | "local" | "national";
export type Difficulty = 1 | 2 | 3 | 4 | 5;
export type ExamFocus = "foundations" | "local" | "national" | "both";

export interface LessonMeta {
  slug: string;
  title: string;
  unitId: string;
  path: PathId;
  subjectAreaId: string;
  prerequisiteSlugs: string[];
  difficulty: Difficulty;
  estimatedMinutes: number;
  status: LessonStatus;
  order: number;
}

export interface UnitMeta {
  id: string;
  title: string;
  path: PathId;
  subjectAreaId: string;
  description: string;
  lessonSlugs: string[];
}

export interface SubjectArea {
  id: string;
  title: string;
  description: string;
}

export type ProblemType = "mc" | "numeric";

export interface Problem {
  id: string;
  title?: string;
  topic: string;
  topics: string[];
  difficulty: Difficulty;
  examFocus: ExamFocus;
  type: ProblemType;
  question: string;
  choices?: string[];
  /** MC: choice letter A–D; numeric: canonical number */
  answer: string | number;
  answerUnit?: string;
  tolerance?: number;
  requireUnit?: boolean;
  hints: string[];
  solution: string;
  commonWrongApproaches?: string;
  sources?: string[];
  tags?: string[];
}

export interface DiagnosticQuestion extends Problem {
  diagnosticTopic: string;
}

export type { Problem as PracticeProblem };

export interface DiagnosticDraft {
  index: number;
  answers: Record<string, string>;
  skipped: string[];
  updatedAt: string;
}

export type ExamId = "local" | "previous" | "national";
export type ExamSheet = {
  answers: string;
  flagged: number[];
  startedAt: number;
  timed: boolean;
  finishedAt?: number;
};

export type ReviewItem = { id: string; outcome: "correct" | "incorrect" | "assisted" | "skipped" };

export type WrittenAttempt = {
  response: string;
  /** Present only once the student has explicitly scored this part. */
  credit?: [boolean, boolean];
};
export interface ProgressState {
  version: 1;
  completedLessons: string[];
  lastLessonSlug?: string;
  problemAttempts: Record<
    string,
    {
      attempts: number;
      lastCorrect: boolean;
      lastAt: string;
      solutionViewed?: boolean;
      streak?: number;
    }
  >;
  bookmarks: string[];
  revisitTopics: string[];
  lastReview?: ReviewItem[];
  written?: Partial<Record<WrittenSlug, WrittenAttempt[]>>;
  examSheets?: Partial<Record<ExamId, ExamSheet>>;
  diagnosticDraft?: DiagnosticDraft;
  diagnosticResults?: {
    answers?: Record<string, string>;
    takenAt: string;
    byTopic: Record<string, { correct: number; total: number; skipped?: number }>;
  };
  quizDrafts?: Record<string, DiagnosticDraft>;
  quizResults?: Record<
    string,
    { score: number; total: number; takenAt: string; answers?: Record<string, string> }
  >;
}
