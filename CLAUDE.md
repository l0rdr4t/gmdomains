# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A self-contained single-page "GM Domains Quiz" that profiles a tabletop RPG game master across five domains: **Engineer, Freeform, Simulationist, Procedural, Storyteller**. The user ranks 5 answers per question across 15 questions; scores are summed (top = 5 points, bottom = 1) and rendered as a radar chart.

## Architecture

The entire app lives in a single file: `index.html`. There is no build step, no package manager, no tests, and no server. To run it, open `index.html` in a browser (or serve the directory with any static file server).

Three CDN-loaded libraries do all the heavy lifting:
- **Alpine.js** — reactive state and templating via `x-data`, `x-for`, `x-if`, `x-ref`
- **SortableJS** — drag-to-reorder for the answer list
- **Chart.js** — radar chart on the results screen

All app state and logic live in the `quiz()` factory function inside the `<script>` block. Key pieces:

- `questions` — the 15-question bank. Each entry has `q` (the prompt) and `a` (an object keyed by domain name → answer text). **The five keys of every `a` object must exactly match the five strings in `domains`**, otherwise scoring and rendering will break.
- `current` — the live ordering of the question on screen, as `[{domain, text}, ...]`. SortableJS mutates the DOM; `initSortable`'s `onEnd` handler reads the new DOM order back into `current` by matching `data-domain` attributes.
- `answers[i]` — the saved ranking for question `i`, stored as an array of domain names (not full objects). Survives Back/Next navigation via `loadQuestion`, which rehydrates `current` from the saved order if present.
- `computeScores` — sums `(5 - position)` for each domain across all answered questions. Max possible per domain is 75 (5 × 15).
- `drawChart` — fires once when `finished` flips true (via `$watch`); the radar's `r` axis is hardcoded `min: 0, max: 75` to match that scoring ceiling. If question count or scoring changes, update this max.

The Sortable instance is destroyed and recreated on every question change (`initSortable`) because Alpine re-renders the `<ul>` children via `x-for`.

## Editing the question bank

When adding/removing questions or changing domains, keep these in sync:
- Every question's `a` object must contain exactly the five domain keys.
- The `r.max` in `drawChart` should equal `5 × questions.length`.
- The `domains` array drives chart labels, score grid, and the contract for `a` keys — renaming a domain requires updating every question.
