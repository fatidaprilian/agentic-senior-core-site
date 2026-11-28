# API And Layout Contract

## 1. NPM Version Fetch

The site displays the latest published package version from the public NPM registry via a single shared `useNpmVersion` hook in `App.tsx`.

- Endpoint URL: `https://registry.npmjs.org/@ryuenn3123/agentic-senior-core/latest`
- Method: `GET` (5-second `AbortController` timeout + strict runtime semver validation)
- Expected response:

```json
{
  "name": "@ryuenn3123/agentic-senior-core",
  "version": "6.27.1"
}
```

- Fallback: if the request fails, times out, or returns an invalid payload, display the compiled fallback version `v6.27.1` (`v6.27` short badge in Navbar and Installation).
- UX rule: rendering must not block while the version loads.

## 2. Theme Token API

The site uses CSS custom properties on `:root` and `html.dark`. Light mode is default; dark mode is opt-in through the theme toggle.

| Variable | Light mode | Dark mode | Purpose |
|---|---:|---:|---|
| `--bg-base` | `#f7f8fb` | `#151515` | Page background |
| `--bg-surface` | `#ffffff` | `#222222` | Primary card surface |
| `--bg-muted` | `#e7edf3` | `#2f2f2f` | Secondary panels |
| `--text-primary` | `#111111` | `#f7f1df` | Main text |
| `--text-muted` | `#566170` | `#c0b7a4` | Secondary text |
| `--border-strong` | `#111111` | `#f7f1df` | Neo-brutal structural border |
| `--accent` | `#ff6b35` | `#ff875c` | Primary action and focus |
| `--accent-live` | `#96f550` | `#baff63` | Live version/status and active tab |
| `--accent-violet` | `#7b61ff` | `#a996ff` | Secondary metadata accent |
| `--ink-on-accent` | `#111111` | `#111111` | High-contrast text on `--accent` |
| `--ink-on-live` | `#111111` | `#111111` | High-contrast text on `--accent-live` |
| `--ink-on-violet` | `#ffffff` | `#111111` | WCAG AA text on `--accent-violet` |
| `--surface-terminal` | `#111111` | `#111111` | Terminal and command block background |
| `--ink-terminal` | `#f7f8fb` | `#f7f8fb` | Terminal text |
| `--ink-terminal-code` | `#fff7df` | `#fff7df` | Command block text |

## 3. Responsive Recomposition

- Mobile `< 720px`: one-column hero, nav links hidden, stepper/tab panels stack vertically, command blocks full width.
- Tablet `720px-900px`: 12-column grid collapses cleanly with reduced hard shadows.
- Desktop `> 900px`: hero and major sections use the exposed 12-column grid.

No layout may require horizontal scroll.
