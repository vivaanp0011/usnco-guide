# Lesson authoring contract

1. Create `content/lessons/{slug}.mdx` with frontmatter `title` only.
2. Do **not** add "Suggested next lesson" (the app footer handles navigation).
3. Use **two or more** `<UnderstandingCheck>` blocks with:
   - unique `id="{slug}-topic"`
   - `choices="A|B|C|D"` pipe-separated (not JS arrays)
   - `answer="B"` letter form when possible
4. Include ≥2 worked examples, common mistakes, sources with textbook chapters.
5. Practice section: `/practice/{topic}#{firstProblemId}` using that lesson's subject and problem IDs.
6. Create `content/problems/{slug}.ts` exporting `{slugCamel}Problems` with 6–10 original problems; verify math.
7. Register problems in `content/problems/index.ts`.
8. Add IDs to `content/lesson-practice.ts`.
9. In `content/curriculum.ts`, set `status: "published"` and `nextLessonSlug` chain only when complete.
10. Writing tone: clear student-to-student chemistry; no marketing fluff.