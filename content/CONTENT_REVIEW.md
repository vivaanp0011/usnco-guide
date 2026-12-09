# Curriculum content review

Track depth, QA, and difficulty calibration for the published guide. Update this file when lessons or problem banks change.

**Rubric:** See `src/lib/difficulty.ts`. **Titles:** `content/problem-titles.ts` (regenerate with `npm run titles:build`). Legacy `title` fields on problems are disallowed (`npm run titles:strip`).

**Problem QA status** (last updated December 6, 2026)

| Bank | Count | Curated title | Difficulty pass | Independent re-solve | Verification status |
|------|------:|---------------|-----------------|----------------------|---------------------|
| equilibrium | 20 | yes | Dec 2026 | spot-check only | author-checked; independent pass open |
| mole-map … org-mechanisms | 160 | yes | Dec 2026 | spot-check only | author-checked; independent pass open |
| diagnostic | 13 | n/a (diagnostic-only) | n/a | open | author-checked; independent pass open |
| equilibrium-quiz | 8 | n/a (quiz-only) | quiz D4 ok | open | author-checked; independent pass open |

*Independent re-solve of all 180 practice problems, 13 diagnostic questions, and 8 quiz questions is not yet complete; priorities are equilibrium ICE, titration numerics, and Nernst inverse problems.*

## Lesson depth (published)

| Lesson | Lines (approx.) | Worked examples | Understanding checks | Depth vs titration model |
|--------|----------------:|------------------|----------------------|--------------------------|
| acid-base-titrations | 180+ | 3+ stepped | 2+ | **Reference** |
| ice-tables | 150+ | multiple | yes | strong |
| dynamic-equilibrium | 140+ | yes | yes | strong |
| kc-and-kp | 140+ | yes | yes | strong |
| weak-acids | 114 | 4 stepped | 2 | **expanded Dec 2026** |
| buffers | 110 | 4 stepped | 2 | **expanded Dec 2026** |
| rate-laws | 123 | 3 stepped | 2 | **expanded Dec 2026** |
| solubility-ksp | 90+ | 2 stepped | 2 | **expanded Dec 2026** |
| functional-groups | 95+ | 2 stepped | 2 | **expanded Dec 2026** |
| gibbs-spontaneity | 130+ | 3 stepped | 2 | **expanded Dec 2026** (ΔG°–K table + K estimate) |
| enthalpy-hess | 93 | yes | yes | adequate |
| nernst | 118 | yes | yes | adequate |
| org-mechanisms | 107 | yes | yes | adequate |
| remaining foundations/local | 100–130 | varies | usually 2 | baseline OK |

## Recent fixes (Dec 2026)

- **Gibbs spontaneity:** Added $\Delta G^\circ$–$K$ reference table, $RT$ estimate at 298 K, and a third worked example estimating $K$ from $\Delta G^\circ$.
- **Titles:** Removed clipped auto-`title` fields from all problem banks; practice UI and search use `problemTitle()` → curated catalog only.
- **Difficulty:** Aligned tiers — e.g. $K_p$ with $\Delta n=0$ (D2), multiply $K$ (D2), $K_p$ conversion with $\Delta n\neq0$ (D3), routine ICE (D3), quadratic ICE (D4), conceptual $Q_{sp}$ / common ion (D2–D3).
- **Titrations:** Weak acid + weak base indicator row: equivalence pH depends on relative strengths, not “near 7”.
- **Validation:** `validate:content` requires a curated title for every practice id (excludes `diag-*`, `eq-quiz-*`) and rejects legacy `title` on problems.

## Backlog

1. Re-solve numeric problems in batches (equilibrium, acids, redox first).
2. Deepen thinnest thermo/descriptive lessons toward titration-style tables + third worked example where missing.
3. Add curated titles for diagnostic and quiz-only ids or exclude them explicitly in UI.
4. Per-problem specificity in `scripts/build-curated-titles.ts` where bank-level labels are too generic.