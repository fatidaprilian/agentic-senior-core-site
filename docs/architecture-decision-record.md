# Architecture Decision Record: v6.34.0 Static Studio Site

## Context

The landing page targets `@ryuenn3123/agentic-senior-core` `v6.34.0`, which ships `71`-line canonical core rules, `10` skills (`7` default + `3` opt-in: `/asc-qa`, `/asc-pentest`, `/asc-seo`), `46` post-edit checks, `19` security patterns, and support across `20` editors and CLIs.

## Decisions

1. **Single-Source-of-Truth Data Modules:** Keep version constants and check counts in `src/constants/release.ts`, benchmark rows in `src/data/benchmarks.ts`, hook stages and code comparisons in `src/data/hooks.ts`, skill catalog entries in `src/data/skills.ts`, and editor/install definitions in `src/data/hosts.ts`. Guard cross-file consistency via `tests/*.test.mjs`.
2. **Modular Section Components:** Compose the page from focused components (`Navbar`, `Hero`, `BenchmarksSection`, `GateStorySection`, `CodeCraftSection`, `WorkflowsAndHostsSection`, `Installation`, `Footer`, `CopyCommand`, `StudioIcons`) with `LazyMotion` (`domMax`, `strict`) and `MotionConfig reducedMotion="user"`.
3. **Static HTML Prerendering:** Render `src/entry-server.tsx` during `npm run build` via `scripts/prerender.mjs` so crawlers and slow connections receive complete semantic HTML inside `#root` immediately.
4. **Restrained Editorial Light/Dark Banding:** Alternate light archival paper (`--st-paper`), white (`--st-white`), gallery (`--st-gallery`), and dark charcoal (`--st-void`) bands using `Space Grotesk`, `Plus Jakarta Sans`, and `IBM Plex Mono`, omitting dark-mode toggles, small-caps kickers, card soup, and simulated live telemetry.
5. **Single-Language Plain Copy & Glossary Lock:** Lock UI copy to English with canonical terms (`editors`, `Skills`), concise descriptions free of internal subsystem jargon, and no adjacent copy echoing.

## Consequences

- `npm test` catches drift in editor counts, skill counts, SEO metadata, JSON-LD version, and benchmark column parity.
- Crawlers and screen readers receive prerendered landmarks with zero layout shift on initial load.
- Changes to release counts or editor integrations require updating only one constant or data entry.
