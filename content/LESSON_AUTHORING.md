# Writing a lesson

## Start with a problem the student can picture

Ask for a prediction or show two plausible answers. Introduce the idea needed to tell them apart. Make the first calculation slow enough for someone to see why each line follows. Then vary one quantity or assumption and ask the reader to reason about the change. Include the check you would personally use to catch a mistake.

Use a consistent symbol for each quantity, write units during substitutions and distinguish observations from assumptions. Name the idealizations that matter. Give a link to the specific textbook section or primary source that a student can use for another explanation.

## Register the lesson

1. Add `content/lessons/<slug>.mdx` with YAML frontmatter containing the exact `title` in `content/curriculum.ts`. Start the body with the motivating problem. Use level-two headings for the outline.
2. Add the lesson to its unit and set its prerequisites in `content/curriculum.ts`. Every prerequisite should occur earlier in the study sequence. The app generates the previous and next links.
3. Add the learning objective and any model title to `content/learning.ts`, plus likely search terms to `content/lesson-keywords.ts`.
4. Link the practice IDs and their topic in `content/lesson-practice.ts`. Add a question and a short, original hint in `content/exam-practice.ts`. Count PDF pages starting with the cover. Keep the official problem and figures on ACS.

## MDX components

Each lesson needs at least two worked examples, two graded checks and one prompt that the student can attempt before opening the explanation. Place an example or model under the relevant level-two heading. Leave a blank line on each side of Markdown inside a component. Use single dollar signs for inline math and double dollar signs for display math.

```mdx
<Worked title="Choose the volume that belongs in the denominator">

We dissolve 0.020 mol of solute and bring the solution to 250 mL.
The final volume is 0.250 L, so the concentration is $0.020/0.250=0.080$ M.

</Worked>

<NumericCheck id="solutions-conc-half" question="The same amount is diluted to 500 mL. What is the new concentration in M?" answer="0.040" tolerance="0.0005" unit="M" hint="What stays constant as water is added?" explanation="The amount stays at 0.020 mol. Divide by 0.500 L to obtain 0.040 M." />

<UnderstandingCheck id="solutions-conc-count" question="During dilution with water, which quantity stays fixed?" choices="Solution mass|Moles of solute|Total volume|Molarity" answer="B" hint="Assume the solute does not react or escape." explanation="Adding water changes both volume and concentration while preserving the amount of solute." />

<Reveal prompt="What error results if you use milliliters directly in the formula for molarity?">

The numerical denominator is 1000 times too large, so the reported molarity is 1000 times too small.

</Reveal>
```

Use a distinct check ID prefixed with the lesson slug. For multiple choice, separate four choices with pipes. Use the matching letter for the answer. A numeric tolerance is absolute in the displayed unit. The model registry lives in `src/components/mdx/index.tsx`. Keep a new model’s calculation in a testable function and include a text description of what changes.

## Problems and written work

- Register new practice banks in `content/problems/index.ts`. Give them stable IDs, a sequence of hints, a worked solution and a difficulty from the [rubric](../src/lib/difficulty.ts).
- Map each practice ID to a subject in `src/lib/problem-topic-index.ts` and add the names in `scripts/build-curated-titles.ts`. Run `npm run titles:build`. Preserve existing IDs so bookmarks survive.
- Add a reference calculation for each numerical practice answer in `scripts/chemistry-check.mjs`. Confirm that reasonable rounding works and an order-of-magnitude mistake fails.
- Keep written-set metadata in `content/written-index.ts` and the problem, solution and scoring criteria in `content/written.ts`. Provide a distinct reason to award partial credit.
- Run the [full checks](../README.md#verify-a-change) before publishing.
