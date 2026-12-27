# USNCO Guide

[USNCO Guide](https://usncoguide.vercel.app) is a free, open-source study site for the U.S. National Chemistry Olympiad, maintained by [Vivaan Pinglikar](https://github.com/vivaanp0011). The project is independent of the American Chemical Society (ACS).

## For students

- [Take the diagnostic](https://usncoguide.vercel.app/diagnostic) for a suggested starting point, or follow the [Foundations, Local Exam and National Exam paths](https://usncoguide.vercel.app/study).
- The [lesson library](https://usncoguide.vercel.app/lessons) covers 11 subject areas in 42 lessons. Try the 20 interactive models, compare 90 worked examples and answer 100 checks along the way. Each lesson opens with a prediction and closes with questions to answer from memory.
- The [problem bank](https://usncoguide.vercel.app/practice) includes 270 original problems with hints and solutions. Save a problem or come back for [a mixed set](https://usncoguide.vercel.app/practice/review).
- Try a [timed past paper](https://usncoguide.vercel.app/practice/exam) or [write a full solution](https://usncoguide.vercel.app/practice/written) and award partial credit using a rubric. The past paper questions and keys open on the ACS website.
- Use the [chemistry reference](https://usncoguide.vercel.app/reference) for atomic masses, formula breakdowns, constants and equations.

Study records stay in this browser. Use [My progress](https://usncoguide.vercel.app/progress#backup) to export a JSON backup before clearing site data or changing devices. Your backup can contain written answers.

## Run locally

Use Node.js 26 to match production and install from the lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The app uses Next.js App Router, React, TypeScript, Tailwind CSS, local variable fonts, MDX and KaTeX. No credentials or database are required to study locally.

## Verify a change

```sh
npm run validate:content
npm run test:grading
npm run test:chemistry
npm run test:practice-filters
npm run test:ui
npm run lint
npx tsc --noEmit
npm run build
```

Serve that build with `npm run start -- -p 3019 -H 127.0.0.1`. In a second terminal run the following checks.

```sh
npm run test:pages
npm run test:a11y
```

Both accept a different base URL after `--`. The first checks every sitemap page, internal targets, mathematics, assets, redirects and error pages. The second uses axe-core against server-rendered markup. Review responsive layout, contrast, keyboard navigation and interactive states in a browser as well.

## Contribute

[Open an issue](https://github.com/vivaanp0011/usnco-guide/issues/new) with the lesson slug or problem ID, the step in question and a suggested correction. Leave personal data and answer backups out of public issues. For a code or content change, fork the repo and open a pull request with the reasoning and relevant test results.

- [Authoring lessons and exercises](content/LESSON_AUTHORING.md)
- [Chemistry review scope](content/CONTENT_REVIEW.md) and [release checklist](content/CHECKLIST.md)
- [Production deployment](docs/DEPLOY_VERCEL.md)

The application shell and interactions live in `src/app` and `src/components`. Shared grading, progress and chemistry functions live in `src/lib`. The course and problem data are in `content`. Run `npm run titles:build` after editing curated names and `npm run assets:build` when regenerating the share card or favicon.

## License and credits

Original project materials are released under the [MIT license](LICENSE). External resources, including linked ACS exams, belong to their respective rights holders. The guide uses Hanken Grotesk, Lucide icons and original molecular renders from [`scripts/molecule-renderer.html`](scripts/molecule-renderer.html). See [About](https://usncoguide.vercel.app/about) for authorship, review limits and privacy information.
