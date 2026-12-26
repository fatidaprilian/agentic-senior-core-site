# Agentic Senior Core Site

Static-prerendered landing page for [`@ryuenn3123/agentic-senior-core`](https://www.npmjs.com/package/@ryuenn3123/agentic-senior-core) (compiled fallback `v6.34.0`).

## Stack

- React 19 + TypeScript 6 + Vite 8
- Motion (`LazyMotion` + `domMax` strict mode) and Lenis smooth scroll
- Lucide React icons
- Node built-in test runner (`node --test`)
- Build-time HTML prerendering via `scripts/prerender.mjs`

## Commands

```bash
npm run dev      # Start Vite dev server
npm run test     # Run catalog, benchmark, filter, release, and SEO SSOT tests
npm run lint     # Run ESLint across the repository
npm run build    # Type-check, bundle, and prerender dist/index.html
npm run preview  # Serve the production build locally
```

## Project Layout

```text
index.html                  Metadata, Open Graph tags, and JSON-LD schema
public/                     logo.png, banner.jpg, robots.txt, sitemap.xml
scripts/prerender.mjs       Injects SSR markup into dist/index.html during build
src/constants/release.ts    Package constants, fallback version, and check counts
src/data/                   Benchmark rows, hook stages, skills catalog, editor matrix
src/components/             Page sections, navbar, footer, copy control, icons
src/hooks/                  Active section tracking, NPM version fetch, smooth scroll
src/styles/                 CSS tokens (tokens.css) and transitions (motion.css)
src/utils/                  Pure hostFilter and releaseHelpers functions
tests/                      SSOT and unit tests (.test.mjs)
docs/                       Project brief, ADR, flow overview, and API/token contract
```
