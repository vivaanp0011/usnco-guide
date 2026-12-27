# Writing a lesson

## Start with a problem the student can picture

Ask for a prediction or show two plausible answers. Introduce the idea needed to tell them apart. Make the first calculation slow enough for someone to see why each line follows. Then vary one quantity or assumption and ask the reader to reason about the change. Include the check you would personally use to catch a mistake.

Use a consistent symbol for each quantity, write units during substitutions and distinguish observations from assumptions. Name the idealizations that matter. Give a link to the specific textbook section or primary source that a student can use for another explanation.

## Make the reader do the work

Each part of a lesson asks for something before it gives something.

| Part | What the student does | Rule for writing it |
| --- | --- | --- |
| `<Predict>` after the opening | Commits to a guess before the explanation | One per lesson, three choices, each wrong one a real misconception. Give the short answer and leave the reasoning to the lesson. |
| Warm-up | Recalls an earlier lesson | Automatic. The page picks the easiest practice problem from each prerequisite. |
| `<Worked>` then a check | Studies a full solution, then finishes a similar one | Give the first steps in the check’s question and ask for the last. Later checks give no steps. |
| Wrong choice on a check | Learns why that choice fails | Use `feedback` to answer the specific mistake, one entry per choice. |
| `<Recall>` before the last paragraph | Answers three questions without scrolling | Ask for a method, a reason or a common mix-up. Keep each answer under about 30 words. |
| [Mixed review](../src/lib/review.ts) | Meets old problems again after 1, 3, 7, 16 and 35 days | Automatic for practice problems. |

These follow findings on pretesting, retrieval practice, worked examples and spacing. See [Dunlosky et al. 2013](https://doi.org/10.1177/1529100612453266) for a review of which study techniques hold up.

## Keep the prose plain

- Say the chemistry. Cut sentences about the lesson, such as “this is worth remembering” or “here is the trap”.
- Don’t tell readers what they will find surprising or what most students get wrong unless you have evidence.
- Put a warning at the step where the mistake happens, not in a paragraph after it.
- Leave out a summary list. The closing recall does that job.

## Register the lesson

1. Add `content/lessons/<slug>.mdx` with YAML frontmatter containing the exact `title` in `content/curriculum.ts`. Start the body with the motivating problem. Use level-two headings for the outline.
2. Add the lesson to its unit and set its prerequisites in `content/curriculum.ts`. Every prerequisite should occur earlier in the study sequence. The app generates the previous and next links.
3. Add the learning objective and any model title to `content/learning.ts`, plus likely search terms to `content/lesson-keywords.ts`.
4. Link the practice IDs and their topic in `content/lesson-practice.ts`. Add a question and a short, original hint in `content/exam-practice.ts`. Count PDF pages starting with the cover. Keep the official problem and figures on ACS.

## MDX components

Each lesson needs one prediction, at least two worked examples, two graded checks, one prompt that the student can attempt before opening the explanation, and one closing recall with three questions. Place an example or model under the relevant level-two heading. Leave a blank line on each side of Markdown inside a component. Use single dollar signs for inline math and double dollar signs for display math.

```mdx
<Predict question="You pour half of a salt solution into a second beaker. What halved in the first?" choices="The moles of salt|The molarity|Both" answer="A" explanation="Moles and volume both halved, so the molarity is unchanged." />

<Worked title="Choose the volume that belongs in the denominator">

We dissolve 0.020 mol of solute and bring the solution to 250 mL.
The final volume is 0.250 L, so the concentration is $0.020/0.250=0.080$ M.

</Worked>

<NumericCheck id="solutions-conc-half" question="The same amount is diluted to 500 mL. What is the new concentration in M?" answer="0.040" tolerance="0.0005" unit="M" hint="What stays constant as water is added?" explanation="The amount stays at 0.020 mol. Divide by 0.500 L to obtain 0.040 M." />

<UnderstandingCheck id="solutions-conc-count" question="During dilution with water, which quantity stays fixed?" choices="Solution mass|Moles of solute|Total volume|Molarity" answer="B" hint="Assume the solute does not react or escape." explanation="Adding water changes both volume and concentration while preserving the amount of solute." />

<Reveal prompt="What error results if you use milliliters directly in the formula for molarity?">

The numerical denominator is 1000 times too large, so the reported molarity is 1000 times too small.

</Reveal>

<Recall questions="First question?|Second question?|Third question?" answers="First answer.|Second answer.|Third answer." />
```

Use a distinct check ID prefixed with the lesson slug. For multiple choice, separate four choices with pipes. Use the matching letter for the answer. A numeric tolerance is absolute in the displayed unit. The model registry lives in `src/components/mdx/index.tsx`. Keep a new model’s calculation in a testable function and include a text description of what changes.

## Problems and written work

- Register new practice banks in `content/problems/index.ts`. Give them stable IDs, a sequence of hints, a worked solution and a difficulty from the [rubric](../src/lib/difficulty.ts).
- Map each practice ID to a subject in `src/lib/problem-topic-index.ts` and add the names in `scripts/build-curated-titles.ts`. Run `npm run titles:build`. Preserve existing IDs so bookmarks survive.
- Add a reference calculation for each numerical practice answer in `scripts/chemistry-check.mjs`. Confirm that reasonable rounding works and an order-of-magnitude mistake fails.
- Keep written-set metadata in `content/written-index.ts` and the problem, solution and scoring criteria in `content/written.ts`. Provide a distinct reason to award partial credit.
- Run the [full checks](../README.md#verify-a-change) before publishing.
