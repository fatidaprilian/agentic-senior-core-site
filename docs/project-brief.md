# Project Brief: Agentic-Senior-Core Site

## Scope And Objective

This project implements the public landing page for **Agentic-Senior-Core**, the npm package at `E:\Project\Agentic-Senior-Core` (`v6.28.2`).

The site should:

1. Explain the v6.28.2 product surface immediately above the fold: runtime guardrails for AI coding agents across Claude Code, Google Antigravity, OpenAI Codex CLI, Cursor, OpenCode, and 18+ editors, backed by 65-line canonical core rules (`~1.5k tokens`), 8 domain skills (`7 default + 1 opt-in /asc-pentest`), 46 post-edit slop/OWASP checks, and zero-footprint out-of-repo configuration (`asc profile --scan`, `asc insights`, `asc learn`).
2. Demonstrate concrete enforcement moments (`01 Before Run`, `02 After Edit`, `03 Before Stop`), the 6-step Decision Ladder, interactive 4-stage hook simulator, 4-tier host portability matrix, and indicative benchmarks with methodology caveats.
3. Provide host-tailored setup commands (`All Hosts`, `Claude Code`, `Antigravity`, `Codex CLI`, `Cursor`, `OpenCode`) paired with authentic CLI output samples (`asc status`, `asc doctor`, `asc insights`, `asc profile`, `ascx`).
4. Link directly to the source repository manuals (`INSTALLATION.md`, `architecture.md`, `CONFIGURATION.md`, `agent-portability.md`, `benchmarks/RESULTS.md`, `GROUNDING.md`).

## Target Audience

Developers and engineering teams who use AI coding agents across terminal CLIs and IDEs and want deterministic runtime enforcement without polluting repository roots.

## Technical Parameters

- Stack: React 19, TypeScript 6, Vite 8, Motion (`LazyMotion` + `domMax`), Lenis smooth scroll, Lucide React.
- Design system: Atelier Editorial / UI Design Studio aesthetic with warm archival paper light mode default (`#f5f3ef` / `#fdfcfa`), deep charcoal dark mode (`#111110`), `Instrument Serif` + `Plus Jakarta Sans` + `IBM Plex Mono`, hairline borders (`2px` radius), and zero AI-slop telemetry boxes.
- Verification & accessibility: `node:test` unit suite for pure release and host-filter helpers, WCAG 2.2 AA contrast, WAI-ARIA APG keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`) in `UnderlineTabs`, `min-h-dvh`, `overflow-x: clip`, `44px` minimum touch targets, and `prefers-reduced-motion` support.
