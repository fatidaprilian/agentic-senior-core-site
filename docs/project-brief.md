# Project Brief: Agentic-Senior-Core Site

## Scope And Objective

This project implements the public landing page for **Agentic-Senior-Core**, the npm package at `E:\Project\Agentic-Senior-Core` (`v6.26.0`).

The current source repo is a two-tier universal plugin and adapter system. The site should:

1. Explain the v6.26.0 product surface: 65-line canonical core rules (`~1.5k tokens`), plugin-capable hosts and instruction-tier editors (Plugin + Adapter), 8 domain skills (`7 default + 1 opt-in /asc-pentest`), mechanical lifecycle hooks, out-of-repo `asc profile`, headless `asc preview`, and prompt-cache-safe `ascx`.
2. Provide copyable setup commands grounded in the README and CLI: global npm install, `asc global --all`, `asc adapter --all`, and `asc status`.
3. Show compact CLI samples matching the real output of `asc status` and `ascx`.
4. Link directly to the source repository docs for installation, architecture, configuration, and grounding.

## Target Audience

Developers who use AI coding agents across terminal tools and IDEs, and want one small rule package that enforces staff-engineer habits without large project scaffolding.

## Technical Parameters

- Framework stack: React 19, TypeScript 6, Vite 8, Motion, Lucide React.
- Design paradigm: restrained neo-brutal product sheet with strong borders, flat surfaces, copyable commands, and a visible product mark.
- Styling: CSS custom properties, responsive grid, no horizontal scroll (`overflow-x: clip`, `min-h-dvh`).
- Accessibility floor: WCAG 2.2 AA contrast and target sizing, keyboard-accessible ARIA tabs and skip link, visible focus states, and `prefers-reduced-motion` support.
