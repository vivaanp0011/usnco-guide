# Release checklist

## Content

- [ ] Read the opening question, work the first example and try the follow-up without its solution. Make sure the example teaches the method the follow-up needs.
- [ ] Check the chemical formulas, state labels, assumptions, signs and units. Recalculate answers at full precision before choosing a tolerance.
- [ ] Confirm that each hint advances the reasoning and that revealing the answer explains why the result makes sense.
- [ ] Verify book section links and the year, round, question and PDF page of each changed exam link.
- [ ] Update the [review notes](CONTENT_REVIEW.md) if the coverage changes.

## Interface

- [ ] Test a small phone and a wide screen in both themes. Check long math expressions, table scrolling, print worksheets, model labels and keyboard focus.
- [ ] Follow a question from search to a lesson or problem, answer it, retry and find the result on My progress.
- [ ] Check quiz resume, the timed sheet, written partial credit and backup import when changing persistence. Preserve earlier version 1 data.
- [ ] Exercise the reference with a hydrate and an invalid formula. Compare the atom counts with pencil-and-paper work.

## Delivery

- [ ] Regenerate affected titles or assets and run the [repository checks](../README.md#verify-a-change).
- [ ] Review the diff for unrelated or private data. Confirm that the production deployment uses the reviewed commit.
- [ ] Check the public URL, a lesson, a problem link and the production sitemap using the [deployment guide](../docs/DEPLOY_VERCEL.md).
