# API And Layout Contract

## 1. NPM Version Fetch

The site displays the latest published package version from the public NPM registry via a single shared `useNpmVersion` hook in `App.tsx`, delegating parsing to `src/utils/releaseHelpers.ts`.

- Endpoint URL: `https://registry.npmjs.org/@ryuenn3123/agentic-senior-core/latest`
- Method: `GET` (5-second `AbortController` timeout + strict runtime semver validation)
- Expected response:

```json
{
  "name": "@ryuenn3123/agentic-senior-core",
  "version": "6.28.2"
}
```

- Fallback: if the request fails, times out, or returns an invalid payload, display the compiled fallback version `v6.28.2` (`v6.28` short badge in Navbar, Installation, and Footer).
- UX rule: rendering must not block while the version loads.

## 2. Theme Token API

The site uses CSS custom properties on `:root` and `html.dark`. Warm archival paper light mode is default; dark mode is opt-in through `ThemeToggle`.

| Variable | Light mode | Dark mode | Purpose |
|---|---:|---:|---|
| `--bg-base` | `#f5f3ef` | `#111110` | Page background |
| `--bg-surface` | `#fdfcfa` | `#181715` | Studio surface panels |
| `--bg-muted` | `#eae6df` | `#22211e` | Table headers and secondary fills |
| `--text-primary` | `#141311` | `#f4f1eb` | Main ink |
| `--text-muted` | `#57534e` | `#a8a29e` | Secondary ink |
| `--border-strong` | `#141311` | `rgba(244, 241, 235, 0.3)` | Primary hairline controls |
| `--border-soft` | `rgba(20, 19, 17, 0.14)` | `rgba(244, 241, 235, 0.12)` | Section and cell dividers |
| `--accent` | `#c83e1b` | `#eb5e38` | Editorial italic accent and primary hover |
| `--accent-live` | `#1f6e43` | `#52c482` | Verified status and passing checks |
| `--accent-violet` | `#4f46a8` | `#b4a8f8` | Shadow/filter secondary indicator |
| `--surface-terminal` | `#181715` | `#0c0b0a` | Code diff and CLI workbench background |

## 3. Responsive Recomposition

- Mobile `<= 768px`: single-column grids (`minmax(0, 1fr)`), mobile drawer navigation with `Escape` handling, wrapped command strips, and `overflow-x-auto` table containment.
- Tablet `<= 1024px`: 12-column grid collapses cleanly to `minmax(0, 1fr)` and sticky inspector unpins.
- Desktop `> 1024px`: 12-column editorial grid with `LazyMotion` (`domMax` async chunk) and Lenis smooth scroll (`prefers-reduced-motion` aware).
