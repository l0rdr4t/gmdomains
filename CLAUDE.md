# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A self-contained "GM Domains Quiz" single-page app that profiles a tabletop RPG game master across five domains: **Engineer, Freeform, Simulationist, Procedural, Storyteller**. The user ranks 5 answers per question across 15 questions; scores are summed using a weighted ranking array and rendered as a radar chart.

## Running

No build step, no package manager, no tests. Open `index.html` in a browser, or serve the directory with any static file server. All scripts use plain `<script>` tags (not ES modules) so the `file://` protocol works.

## File layout

```
index.html              Markup only — Alpine bindings, no inline JS or CSS
css/
  styles.css            All styling (uses CSS custom properties on :root)
js/
  data/
    questions.js        Quiz data: domains, emojis, ranking weights, question bank
  quiz.js               Alpine component registered via Alpine.data('quiz', ...)
```

The data file exposes globals (`window.QUIZ_DOMAINS`, `QUIZ_EMOJIS`, `QUIZ_RANKINGS`, `QUIZ_QUESTIONS`) which `js/quiz.js` reads when constructing component state. Globals are used instead of ES module imports so the app still works when opened directly via `file://`.

**Script order in `index.html` matters:** SortableJS and Chart.js load first (their globals must exist when the component runs), then `js/data/questions.js` and `js/quiz.js` (defer), and finally Alpine itself (defer). Because Alpine is last, the `alpine:init` event fires after `Alpine.data('quiz', ...)` has registered, so the component is ready before Alpine walks the DOM.

## Architecture

Three CDN-loaded libraries do the heavy lifting:
- **Alpine.js** — reactive state and templating (`x-data`, `x-if`, `x-for`, `x-ref`, `@click`)
- **SortableJS** — drag-to-reorder for the answer list
- **Chart.js** — radar chart on the results screen

All quiz logic lives in the component registered as `Alpine.data('quiz', () => ({ ... }))` inside `js/quiz.js`. Markup binds to it via `x-data="quiz"` (no parentheses — that's the canonical Alpine 3 form when using `Alpine.data()`).

Key pieces:

- `questions` — pulled from `window.QUIZ_QUESTIONS`. Each entry has `q` (the prompt) and `a` (an object keyed by domain name → answer text). **Every `a` object must contain exactly the five keys in `domains`**, otherwise scoring and rendering will break.
- `rankings` — `[7, 5, 3, 1, 0]`. Points awarded for placing an answer 1st, 2nd, 3rd, 4th, 5th. Non-linear by design: top picks dominate, bottom contributes nothing.
- `answers[i]` — the saved ranking for question `i`, stored as an array of domain names. Survives Back/Next navigation; `loadQuestion` rehydrates the rendered list from this array if present.
- `renderList(order)` — manually builds the answer `<li>` nodes via `createElement`. **The list deliberately does not use `x-for`** because Alpine's keyed reconciliation conflicts with SortableJS's DOM mutations (causing blank items and broken state after a few drags). Sortable owns the list DOM; Alpine only re-renders it when the question changes.
- `saveCurrent` — reads the current rank order back out of the DOM via `data-domain` attributes on each `<li>`.
- `computeScores` — sums `rankings[i]` for each domain across all answered questions.
- `drawChart` — fires once via `$watch('finished', ...)`. The radar's `r` axis is hardcoded `min: 0, max: 100`.

## Editing the question bank

When adding/removing questions or changing domains, keep these in sync:
- Every question's `a` object in `js/data/questions.js` must contain exactly the five domain keys.
- The `r.max` in `drawChart` (in `js/quiz.js`) should comfortably cover `rankings[0] × questions.length` (currently 7 × 15 = 105; the chart caps at 100).
- The `QUIZ_DOMAINS` array drives chart labels, score grid, and the contract for `a` keys — renaming a domain requires updating every question and the `QUIZ_EMOJIS` map.
