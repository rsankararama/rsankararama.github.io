# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page portfolio built with Astro, GSAP and Lenis, deployed to GitHub Pages at https://rsankararama.github.io/.

## Commands

```bash
npm run dev               # http://localhost:4321
npm run dev -- --host     # also reachable from a phone on the network
npm run check             # astro check (types); CI runs it
npm run build             # into dist/
npm run preview           # serve the build
```

There are no tests or linter. `check` and `build` are the gates; verify layout and animation in a browser.

A dev server may already be running. `npx astro dev status` shows it; `npx astro dev stop` stops whichever one is running for this project, including one the user started.

Every push to `main` deploys (`.github/workflows/deploy.yml`).

## Architecture

`src/pages/index.astro` composes one component per section. Text content lives in `src/data/*.ts` (impact numbers are in `Impact.astro`, colour and spacing tokens in `src/styles/global.css`).

`src/layouts/Base.astro` loads two client scripts: `scripts/filter.ts` (project filters) and `scripts/motion.ts`, which orchestrates everything else in `src/scripts/`.

Components and scripts are coupled through class names and attributes, so renaming markup can silently break animation:

- `[data-section]` names the section shown in the header; `[data-reveal]` fades in on scroll; `[data-hero]` joins the intro timeline; `[data-field]` is where the canvas dots from `.records` (in `index.astro`) settle.
- Elements created by scripts need `:global()` in scoped Astro styles.
- The `welcoming` class on `<html>` is set by an inline script in `Base.astro` (once per tab, not with a URL hash or reduced motion) and removed after `welcome.ts` finishes.

`motion.ts` has separate `gsap.matchMedia` branches for reduced motion and normal motion. A feature usually needs a path in both, and whatever the motion branch creates must be undone in its cleanup.

Anything that changes page height must call `ScrollTrigger.refresh()`.

## Layout constraints

- The portrait keeps its 4:5 framing on every screen; only its size changes.
- The hero name flies into the header (`nav.ts`, `flyName`). Its target is measured from `.brand`.
- At `max-width: 30rem` the header is two rows: links on top, name below. While `header[data-unnamed]` is set (toggled by `nav.ts`), only the links row has a backdrop, and `Hero.astro` pulls the hero up into the free row.
