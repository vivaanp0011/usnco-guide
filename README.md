# USNCO Guide

Free, open-source study site for the U.S. National Chemistry Olympiad.

Maintained by **[Vivaan Pinglikar](https://github.com/vivaanp0011)**.

- Live site: [usncoguide.vercel.app](https://usncoguide.vercel.app)
- Source: [github.com/vivaanp0011/usnco-guide](https://github.com/vivaanp0011/usnco-guide)
- License: [MIT](LICENSE)

**What should I learn next? How do I understand it? What should I practice?**

Independent educational resource — **not affiliated with or endorsed by the American Chemical Society.**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847).

```bash
npm run build
npm run start
```

## Add content

| Content | Location |
|--------|----------|
| Curriculum metadata | `content/curriculum.ts` |
| Lessons (MDX) | `content/lessons/<slug>.mdx` |
| Practice problems | `content/problems/equilibrium.ts` (export from `content/problems/index.ts`) |
| Diagnostic items | `content/problems/diagnostic.ts` |
| ACS / resource links | `content/resources.ts` |

### New lesson checklist

1. Add a `LessonMeta` entry in `content/curriculum.ts` with `status: "published"` when ready.
2. Create `content/lessons/<slug>.mdx` with objectives, prerequisites, explanations, worked examples, common mistakes, understanding check (`<UnderstandingCheck ... />`), practice link, sources, and next lesson.
3. Use `$...$` / `$$...$$` for math (KaTeX). Do not use `\ce{}`.
4. Planned lessons keep `status: "planned"` and must not have routable MDX files.

### Problem format

Problems are typed in `src/lib/types.ts`: topic, difficulty, `mc` vs `numeric`, `hints[]`, `solution`, optional `tolerance` and `answerUnit`.

## Scripts

```bash
npm run test:grading
```

## Current content scope

- **Published:** chemical equilibrium unit (7 lessons), Nernst electrochemistry and organic mechanisms lessons, 36 practice problems across equilibrium/redox/organic banks, equilibrium mastery quiz, multi-topic diagnostic.
- **Planned:** other units in the curriculum navigation only.

## Unfinished / review

- Only the equilibrium unit is fully authored.
- No formal external chemistry peer review yet.
- Progress “topics to revisit” is stored but not yet editable from the diagnostic results UI.

## Stack

Next.js 15, TypeScript, Tailwind CSS, MDX (`next-mdx-remote`), KaTeX.

## License

MIT — see [LICENSE](LICENSE).