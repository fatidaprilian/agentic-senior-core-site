# Architecture Decision Record: v6.27.1 Product-Sheet Sync

## Context

The source project at `E:\Project\Agentic-Senior-Core` evolved from v6.26.0 through v6.27.1 with a 5-host split hook architecture (Antigravity, Claude Code, Codex CLI, Cursor, OpenCode V2), 4-tier host classification in `asc status`, live hook manifest/latency dry-runs in `asc doctor`, deterministic codebase profiling (`asc profile --scan`), out-of-repo evidence learning (`asc insights`, `asc learn`, Repo Identity keys), `Stop` Scope Drift and commit/PR writing gates, and polyglot `ascx` test adapters (`pytest`, `go test`, `cargo test`), building on the v6.26.0 65-line canonical rules file, 8 domain skills, and headless `asc preview`.

## Decision

Keep the restrained neo-brutal product sheet and UI/accessibility invariants established in v6.26.0 while syncing product copy, CLI samples, and fallback versions to v6.27.1:

1. Centralize release constants (`src/constants/release.ts`), validated NPM fetching with timeout (`src/hooks/useNpmVersion.ts`), and clipboard copying with error recovery (`src/components/CopyCommand.tsx`), updating fallback versions to `v6.27.1` / `v6.27`.
2. Enforce WCAG 2.2 AA contrast on `.badge-violet` in dark mode via `--ink-on-violet: #111111`, 44px minimum touch targets, a skip link, and `MotionConfig reducedMotion="user"`.
3. Replace consecutive card-soup grids in Installation and Documentation links with semantic `<ol className="install-stepper">` and `<ul className="neo-card doc-links-list">` structures, plus proper `role="tablist"` / `role="tabpanel"` controls.
4. Sync all copy, CLI samples (`asc status`, `asc doctor`, and compact `ascx`), and GitHub manual links (`INSTALLATION.md`, `architecture.md`, `CONFIGURATION.md`, `GROUNDING.md`) to `E:\Project\Agentic-Senior-Core` v6.27.1.

## Consequences

- Every version badge, CLI sample, host tier, skill name, and doc link reflects the actual v6.27.1 package.
- The visual identity remains intact while preserving contrast, focus, motion, and anti-card-soup invariants.
- Future updates should verify `package.json`, `README.md`, `CHANGELOG.md`, `docs/INSTALLATION.md`, `docs/architecture.md`, `docs/CONFIGURATION.md`, and `docs/GROUNDING.md` in the source repo.
