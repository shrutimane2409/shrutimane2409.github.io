# Shruti Mane - Portfolio

A premium, cinematic engineering portfolio built with React, TypeScript, Vite and GSAP.
Design direction: "Engineering, visualized" - dark near-black background, warm ivory type,
one amber accent, technical schematics instead of cards, and a signature cursor-proximity
interaction shared across every diagram.

## What's real vs. illustrative

- Every project's description, tech list and "key areas" are grounded in the resume and
  project details provided - nothing is invented.
- SettleFlow's activity feed and QueryPilot's query/result demo are **illustrative** -
  clearly a rendering of how the real pipeline works, not live production data.
- LinkedIn, GitHub and email in Contact are real.

## Stack

React 19 - TypeScript - Vite - Tailwind CSS v4 - GSAP - lucide-react

No Three.js / WebGL: every diagram is inline SVG + CSS, which keeps the whole site fast
and avoids the "3D portfolio" cliche the design direction explicitly ruled out.

## Project structure

```
src/
├── components/   # Nav, Loader, CustomCursor, Schematic (the signature diagram component), icons
├── sections/     # Hero, AboutMe (photo), About (How I Build), Projects (4 scenes), Stack, Experience, Contact
├── data/         # content.ts - single source of truth for all copy and structured data
├── assets/       # profile.jpg - profile photo used in the About section
└── hooks/        # useReducedMotion, useScrollSpy
```

## The signature interaction

`components/Schematic.tsx` renders an SVG diagram of nodes and animated flow-lines, and
wires a `pointermove` listener that lights up whichever node the cursor is nearest to.
It's used in the hero and all four project diagrams, so it reads as part of the site's
identity rather than a one-off effect. It's skipped entirely under `prefers-reduced-motion`.

## Running locally

```bash
npm ci
npm run dev
```

```bash
npm run lint
npm run check:content
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## Editing content

Almost everything is data-driven from **`src/data/content.ts`** - profile text, the four
project scenes, stack layers, experience, education and contact links all live there.

## Deploying to GitHub Pages

### Option A - GitHub Actions (recommended)

Pull requests run lint, content consistency checks and a production build via `.github/workflows/validate.yml`; they cannot deploy Pages. `.github/workflows/deploy.yml` deploys on every push to `main`.
In **Settings -> Pages**, set **Source** to **GitHub Actions**.

If deploying to a project page (`github.io/<repo-name>/`), set `base` in `vite.config.ts`
to `'/<repo-name>/'` first. Leave `base: '/'` for a user page (`shrutimane2409.github.io`).

### Option B - `gh-pages` CLI

```bash
npm run deploy
```

Pushes `dist/` to a `gh-pages` branch. Then set **Source** to that branch in Settings -> Pages.

### After deploying

Update the canonical URL, `og:url` / `og:image`, and the JSON-LD block in `index.html`
to match your actual URL.

## Accessibility & performance

- Respects `prefers-reduced-motion` throughout - the schematic proximity glow, hero entrance,
  timeline fill and scroll-reveal all degrade gracefully.
- No WebGL. Use the actual Vite build output to track JavaScript bundle sizes; avoid treating historical measurements as fixed guarantees.
- Keyboard-navigable, with visible focus states and `aria-pressed` / `aria-current` on
  interactive controls.
