# Project Brief: Agentic Senior Core Site

## Scope And Objective

This repository implements the public landing page for **Agentic Senior Core** (`@ryuenn3123/agentic-senior-core`, fallback version `v6.34.0`).

The site covers:

1. Above-the-fold overview with global install command, primary CTA, four measured highlights, and the studio banner.
2. Paired benchmark results (`Long-Session Context`, `Core Coding Tasks`, `Safety, UI & Reliability`) with methodology caveats and links to `benchmarks/RESULTS.md`.
3. Four runtime hook stages (`Pre-Tool`, `Post-Edit`, `Completion`, `Context & Git`), `46` post-edit checks, `19` security patterns, and three platform pillars.
4. Interactive `Without ASC` / `With ASC` code comparison and the six-step decision ladder.
5. On-demand catalog of `10` skills (`7` default + `3` opt-in: `/asc-qa`, `/asc-pentest`, `/asc-seo`), `71`-line core rules, and a filterable matrix of `20` supported editors and CLIs.
6. Editor-tailored setup and uninstall steppers (`All Editors`, `Antigravity`, `Claude Code`, `Codex CLI`, `Cursor`, `OpenCode`) with single-command updates (`asc update`).

## Target Audience

Developers and engineering teams using AI coding agents across CLIs and IDEs who want runtime guardrails without adding config files to shared repositories.

## Technical Parameters

- Stack: React 19, TypeScript 6, Vite 8, Motion (`LazyMotion` + `domMax`), Lenis smooth scroll, Lucide React.
- Styling: Light archival paper palette (`#f7f7f5` / `#ffffff` / `#eeeeeb`) paired with dark charcoal (`#121214`) bands, crimson accent (`#be123c` / `#fb6f84`), `Space Grotesk` + `Plus Jakarta Sans` + `IBM Plex Mono`, hairline borders, and zero fabricated telemetry chrome.
- Quality & rendering: Static HTML prerendering (`scripts/prerender.mjs`), `node --test` SSOT and unit tests, WCAG 2.2 AA contrast, keyboard-navigable tabs, `min-h-dvh`, `overflow-x: clip`, `44px` minimum touch targets, and `prefers-reduced-motion` support.
