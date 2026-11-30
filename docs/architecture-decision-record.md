# Architecture Decision Record: v6.28.2 Atelier Editorial & LazyMotion Architecture

## Context

The source project at `E:\Project\Agentic-Senior-Core` reached v6.28.2 with 3-bucket evidence insights (`overrideRate`, `fixRate`, `ignoreRate`), passive `SHADOW` tracking, Host-LLM Scout payloads (`asc insights --scout-payload`, `asc learn candidates/approve`), weekly `evidence-rollup.json` summaries, AI-agent bot and `.mailmap` author filtering, and headless `asc preview` hardening.

Previously, the landing page used a v6.27.1 neo-brutalist static sheet, then a dark system-telemetry prototype with a 1.28 MB unoptimized `public/logo.png`, eager `motion` bundle imports, and duplicated tablist markup across 7 components.

## Decision

Adopt a cohesive **Atelier Editorial / UI Design Studio** architecture synced to v6.28.2:

1. **Clarity-First Hero & Consolidated IA:** Lead with AI coding agents and major hosts (`Claude Code`, `Antigravity`, `Codex`, `Cursor`, `OpenCode`) above the fold alongside an interactive 3-moment Runtime Enforcement Specimen (`01 Before Run`, `02 After Edit`, `03 Before Stop`) and integrated `<TelemetryStrip />`. Consolidate navigation to 6 landmarks (`Code`, `Hooks`, `Skills`, `Hosts`, `Install`, `Docs`) and embed `<TerminalDemo />` inside `#install`.
2. **Performance & Bundle Hygiene:** Compress `public/logo.png` to `64x64` (`~9.3 KB`), remove unused Vite starter assets, and migrate `App.tsx` to `<LazyMotion features={loadMotionFeatures} strict>` with `m.*` components.
3. **Reusable Primitives & Pure Unit Tests:** Extract `UnderlineTabs.tsx` with full WAI-ARIA APG keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`) and extract pure `src/utils/releaseHelpers.ts` and `src/utils/hostFilter.ts` tested via `node --test ./tests/*.test.mjs`.
4. **Warm Archival Light Default + Dark Mode Parity:** Default to warm archival paper (`#f5f3ef`) with optional dark mode (`#111110`), single neutral warm-stone scale, `Instrument Serif` + `Plus Jakarta Sans` + `IBM Plex Mono`, and `scroll-padding-top: 84px`.

## Consequences

- First-5-second comprehension improves without sacrificing design-studio craft.
- Main bundle size and image payload drop sharply, while `LazyMotion strict` prevents accidental full-bundle `motion.*` imports.
- Bottom-of-page scroll highlighting resolves accurately via explicit scroll-edge detection in `useActiveSection.ts`.
