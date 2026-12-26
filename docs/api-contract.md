# API And Layout Contract

## 1. NPM Version Fetch

The site fetches the latest published package version once via `useNpmVersion` in `src/App.tsx`, delegating validation and formatting to `src/utils/releaseHelpers.ts`.

- Endpoint URL: `https://registry.npmjs.org/@ryuenn3123/agentic-senior-core/latest`
- Method: `GET` (5-second `AbortController` timeout + strict semver validation)
- Expected response:

```json
{
  "name": "@ryuenn3123/agentic-senior-core",
  "version": "6.34.0"
}
```

- Fallback: if the request fails, times out, or returns an invalid payload, display `FALLBACK_VERSION` (`v6.34.0`, short `v6.34`) from `src/constants/release.ts`.
- UX rule: initial render never blocks on the version fetch.

## 2. CSS Design Tokens (`src/styles/tokens.css`)

Light mode is the sole root color scheme; dark sections use inverted `.band-void` surfaces with explicit ink overrides.

| Variable | Value | Purpose |
|---|---:|---|
| `--st-paper` | `#f7f7f5` | Primary page background (Hero, Skills, Footer) |
| `--st-white` | `#ffffff` | Alternating section and panel surface |
| `--st-gallery` | `#eeeeeb` | Comparison band and light table header fill |
| `--st-void` | `#121214` | Dark band, code workbench, and prompt well background |
| `--st-void-elevated` | `#1b1b1f` | Dark table header and workbench chrome |
| `--st-ink` | `#121214` | Primary text on light bands |
| `--st-ink-soft` | `#4a4a50` | Secondary text on light bands |
| `--st-ink-on-void` | `#f7f7f5` | Primary text on dark bands |
| `--st-ink-void-muted` | `#b4b4bc` | Secondary text on dark bands |
| `--st-accent` | `#be123c` | Accent ink, active underlines, and focus ring (light) |
| `--st-accent-on-void` | `#fb6f84` | Accent ink, highlights, and focus ring (dark) |

## 3. Responsive Breakpoints (`src/index.css`)

- `<= 1024px`: 12-column grids collapse to a single column, sticky preview unpins, stat strip switches to 2 columns, and checkpoint/pillar grids stack.
- `<= 900px`: desktop navigation bar collapses into the accessible mobile menu drawer (`Escape` and outside-click dismissal).
- `<= 700px`: hero display size scales down, stat strip and decision ladder rows stack to 1 column, and the editor matrix table reflows into compact labeled rows without horizontal clipping.
