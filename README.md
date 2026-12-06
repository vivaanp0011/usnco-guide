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
npm run validate:content
npm run test:grading
```

## Content layout

| Content | Location |
|--------|----------|
| Curriculum metadata | `content/curriculum.ts` |
| Lessons (MDX) | `content/lessons/<slug>.mdx` |
| Practice problems | `content/problems/<topic>.ts` (registered in `index.ts`) |
| Lesson ↔ problem links | `content/lesson-practice.ts` |
| Authoring contract | `content/LESSON_AUTHORING.md` |
| Progress checklist | `content/CHECKLIST.md` |

Progress is stored in the browser (`localStorage`, key `usnco-guide-progress-v1`). No account required.

## Deploy (Vercel)

See `docs/DEPLOY_VERCEL.md`. Production:

```bash
npm run deploy:vercel
```

Requires `VERCEL_TOKEN` and project link to `usncoguide`.