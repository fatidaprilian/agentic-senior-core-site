# Architecture Decision Record: v6.26.0 Product-Sheet Sync

## Context

The source project at `E:\Project\Agentic-Senior-Core` evolved from v5/v6.16 into v6.26.0 with a lean 65-line canonical rules file, 8 domain skills (splitting `/asc-reference` into `/asc-backend` and `/asc-deploy`, plus opt-in `/asc-pentest`), out-of-repo `asc profile` configuration, zero-dependency headless `asc preview`, and prompt-cache-safe `ascx` compact footers. The site also required `/asc-review` and `/asc-ui` remediation for dark-mode badge contrast, anti-card-soup stepper/list semantics, single version source of truth, clipboard error handling, and ARIA tab semantics.

## Decision

Keep the restrained neo-brutal product sheet and synchronize both data and engineering invariants:

1. Centralize release constants (`src/constants/release.ts`), validated NPM fetching with timeout (`src/hooks/useNpmVersion.ts`), and clipboard copying with error recovery (`src/components/CopyCommand.tsx`).
2. Enforce WCAG 2.2 AA contrast on `.badge-violet` in dark mode via `--ink-on-violet: #111111`, 44px minimum touch targets, a skip link, and `MotionConfig reducedMotion="user"`.
3. Replace consecutive card-soup grids in Installation and Documentation links with semantic `<ol className="install-stepper">` and `<ul className="neo-card doc-links-list">` structures, plus proper `role="tablist"` / `role="tabpanel"` controls.
4. Sync all copy, CLI samples (`asc status` and compact `ascx`), and GitHub manual links (`INSTALLATION.md`, `architecture.md`, `CONFIGURATION.md`, `GROUNDING.md`) to `E:\Project\Agentic-Senior-Core` v6.26.0.

## Consequences

- Every version badge, CLI sample, skill name, and doc link reflects the actual v6.26.0 package.
- The visual identity remains intact while resolving contrast, focus, motion, and anti-card-soup issues.
- Future updates should verify `package.json`, `README.md`, `CHANGELOG.md`, `docs/INSTALLATION.md`, `docs/architecture.md`, `docs/CONFIGURATION.md`, and `docs/GROUNDING.md` in the source repo.
