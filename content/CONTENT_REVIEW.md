# Chemistry review status

Last updated December 27, 2026.

The guide is a study aid. The writing and data checks include AI assistance. An independent chemistry educator has yet to review the complete course. Report a possible error with a lesson slug, problem ID, or the year, round and question number of an exam.

## Coverage

| Material | Current scope | Checks |
| --- | --- | --- |
| Lessons | 42 across 11 subjects | MDX structure, learning objectives, prerequisites, KaTeX, 90 examples, 100 graded checks, a prediction and closing recall in each lesson, and 20 interactive models |
| Original practice | 157 multiple choice, 113 numerical | Unique IDs, curated titles, grading, lesson links and calculations in `scripts/chemistry-check.mjs` |
| Assessments | 13 diagnostic questions and 8 equilibrium questions | Score, skip, resume, lesson recommendations and separation from the practice bank |
| Written work | 6 original sets, each with 4 parts | Worked answers, self-scoring criteria, draft recovery and export |
| Released exams | 2025 and 2026 Local, 2026 National I, selected 2026 National II links | 180 multiple-choice positions checked against the published keys. Every multiple-choice question has a review link. Some questions support more than one lesson. |
| Reference | 118 elements, formula parsing, constants and equations | Element positions, formula counts and molar-mass examples, including grouped terms and hydrates |

## What the checks establish

A calculation in the test suite uses the quantities in its prompt to evaluate the stored answer and tolerance. Discrete counts and classification questions use reference cases. These checks can catch a sign error, misplaced power of ten or edit to a key. They cannot establish that a question has exactly one defensible interpretation or that every explanation is sound.

The model tests cover physical relationships such as conservation of material, equilibrium limits, the first-order half-life, electrode polarity, orbital occupancy, melting, and the bond angles of an idealized chair. Assumptions belong next to the model or calculation. Examples include ideal gases, dilute solutions, fixed temperature and neglect of small terms.

## Exam data

Use the [ACS released exams](https://www.acs.org/education/olympiad/prepare-for-exams.html) as the source of question text, diagrams and answer keys. This project stores links, original study prompts and numerical choice positions. Retain the published score even where wording deserves clarification. Review notes address 2025 Local 15 and 45 and the temperature units in 2026 National I 45.

Element names follow US spelling. Molar masses follow the rounded values on the 2026 Local paper. Elements without a standard atomic weight are marked with a dash, following [CIAAW](https://ciaaw.org/abridged-atomic-weights.htm). The reference calculator checks stoichiometric counts. It does not determine whether a compound exists or validate oxidation states.

## Editorial priorities

When reviewing a change, solve it without looking at the key. Check units, significant figures, rounding and exceptional cases. Try each distractor and test the solution against the initial assumptions. For a written part, confirm that the partial-credit criterion describes observable work. Use the [difficulty rubric](../src/lib/difficulty.ts) to calibrate a new exercise against adjacent problems.

When a new paper becomes available, confirm the year, time allowed, question order, key page and link destinations. Update the resource verification date only after checking current ACS information.
