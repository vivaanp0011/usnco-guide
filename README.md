# USNCO Guide

A free study site for the **U.S. National Chemistry Olympiad**, maintained by [Vivaan Pinglikar](https://github.com/vivaanp0011).

- **Live site:** [usncoguide.vercel.app](https://usncoguide.vercel.app)
- **Repository:** [github.com/vivaanp0011/usnco-guide](https://github.com/vivaanp0011/usnco-guide)
- **License:** [MIT](LICENSE)

> Independent educational resource — not affiliated with or endorsed by the American Chemical Society (ACS).

## What's included

- **27 lessons** organized across three study paths (**Foundations**, **Local Exam**, and **National Exam**) and 11 chemistry subjects, with KaTeX math and interactive understanding checks.
- **180 original practice problems** (multiple-choice and numeric) with step-by-step hints, answer checking, worked solutions, and common-mistake notes.
- **13-question diagnostic** and an **Equilibrium mastery quiz** that save progress automatically and recommend lessons based on missed or skipped topics.
- **Browser-local progress** saved in `localStorage` (`usnco-guide-progress-v1`) with JSON export and restore — no sign-in required.

## Contributing & Pull Requests

Contributions are welcome via **Pull Requests**. If you spot a chemistry error, a wrong sign or tolerance, an unclear derivation, or a UI/code bug, you can propose a fix directly:

1. **Fork** this repository and create a new branch for your change.
2. **Make your edits** (see the content layout below and `content/LESSON_AUTHORING.md` for lesson conventions).
3. **Run the checks** locally before opening a PR:
   ```bash
   npm run validate:content
   npm run test:grading
   npm run test:practice-filters
   npm run lint
   npm run build
   ```
4. **Open a Pull Request** describing what you changed and why.

All pull requests are reviewed by the maintainer ([Vivaan Pinglikar](https://github.com/vivaanp0011)), who may request edits, adjust changes directly, or merge them at his discretion.

Don't want to open a PR? You can also flag typos or chemistry mistakes anytime by [opening an issue](https://github.com/vivaanp0011/usnco-guide/issues/new).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js dev server on port `3000` |
| `npm run build` | Build production bundle |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run validate:content` | Check lesson slugs, prerequisites, problem IDs, and links |
| `npm run test:grading` | Run numeric/unit grading assertions |
| `npm run test:practice-filters` | Run practice filter parsing checks |

## Project layout

| Content | Location |
| --- | --- |
| Curriculum metadata & study paths | `content/curriculum.ts` |
| Lessons (MDX + KaTeX) | `content/lessons/<slug>.mdx` |
| Practice problems | `content/problems/<topic>.ts` (registered in `content/problems/index.ts`) |
| Lesson ↔ practice sets | `content/lesson-practice.ts` |
| Lesson authoring guidelines | `content/LESSON_AUTHORING.md` |
| Content review status | `content/CONTENT_REVIEW.md` |
| Deployment notes | `docs/DEPLOY_VERCEL.md` |

## License

Released under the [MIT License](LICENSE).