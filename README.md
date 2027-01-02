# Portfolio

A personal portfolio single-page app driven entirely by one JSON data file. Swap the JSON — locally or remotely — and the whole site changes: personal info, skills, projects, experience, theme, and background.

## Features

- **About** — hero with name, role, summary, stat cards, and social links
- **Skills** — category filter chips, skill cards with proficiency bars
- **Projects** — searchable, sortable, paginated table (TanStack Table) with deterministic colored stack/type tags and optional GitHub / live link buttons per project
- **Experience** — timeline of roles with achievements and colored skill tags
- **Contact** — validated form that opens a `mailto:` draft
- **Theming** — dark/light toggle persisted in `localStorage`; JSON-configurable default mode, per-mode primary/secondary palette, and aurora / cursor-glow background
- **Responsive layout** — sidebar on desktop, mobile drawer on small screens

## Tech Stack

- [Vite 8](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [MUI 7](https://mui.com) (`@mui/material`, `@mui/icons-material`, Emotion)
- [TanStack Router](https://tanstack.com/router), [TanStack Query](https://tanstack.com/query), [TanStack Table](https://tanstack.com/table)
- [Zustand](https://zustand.docs.pmnd.rs) for UI state
- [axios](https://axios-http.com) for data fetching
- [Playwright](https://playwright.dev) (Chromium) for E2E tests
- [oxlint](https://oxc.rs) for linting
- Cloudflare Workers for deployment (static assets + SPA fallback)

Node 26 is pinned in `mise.toml`. If your shell isn't mise-activated, prefix commands with `mise exec --`.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Serve the production build on port `4173` |
| `npm run lint` | Run `oxlint` |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run test:e2e:ui` | Run Playwright in UI mode |
| `npm run test:e2e:headed` | Run Playwright headed |

## Data Configuration

Portfolio data is loaded from the first available source:

1. `localStorage['portfolio-json-url']` — runtime override (survives redeploys; useful for testing against a remote file without rebuilding)
2. `VITE_PORTFOLIO_JSON_URL` — build-time environment variable
3. Bundled `src/data/portfolio.json` (placeholder content)

Remote JSON must be a JSON object containing at least the top-level keys `personal`, `skills`, `projects`, and `experience`. Other fields (`about`, `theme`) are optional.

```ts
// Example: load from a remote file in the browser console
localStorage.setItem('portfolio-json-url', 'https://example.com/portfolio.json')
```

```powershell
# Example: build with a remote data source (PowerShell)
$env:VITE_PORTFOLIO_JSON_URL = "https://example.com/portfolio.json"
npm run build
```

> **Note:** `VITE_PORTFOLIO_JSON_URL` is inlined at build time. Changing it requires a rebuild before `npm run preview` or E2E tests pick it up.

### Theme JSON

The optional `theme` object in `portfolio.json` controls the site's look:

```json
{
  "theme": {
    "defaultMode": "dark",
    "dark": { "primary": "#22d3ee", "secondary": "#a78bfa" },
    "light": { "primary": "#0891b2", "secondary": "#7c3aed" },
    "background": { "effect": "aurora", "intensity": 0.6, "interactive": true }
  }
}
```

- `defaultMode` — `"dark"` or `"light"`, used until the visitor toggles the theme
- `dark` / `light` — optional `primary` / `secondary` palette overrides (invalid hex values fall back to defaults)
- `background.effect` — `"aurora"` or `"none"`
- `background.intensity` — `0`–`1`, scales background opacity
- `background.interactive` — enables the cursor glow effect

## Project Structure

```
src/
├── api/          # portfolioApi.ts — fetch, URL resolution, validation
├── components/   # Layout, ProjectsTable, BackgroundEffects
├── data/         # portfolio.json — bundled placeholder data
├── hooks/        # usePortfolio — TanStack Query wrapper
├── store/        # useAppStore — Zustand UI state
├── types/        # PortfolioData and domain types
├── utils/        # tagColors — deterministic tag colors
├── views/        # About, Skills, Projects, Experience, Contact
├── App.tsx       # Theme provider + router
├── main.tsx      # QueryClient + React root
├── router.tsx    # TanStack Router routes
└── theme.ts      # MUI theme built from JSON theme config
tests/
├── e2e/          # Playwright specs
└── helpers/      # portfolio.ts — loads data from env var or bundled JSON
scripts/
└── deploy.sh     # Generates wrangler.jsonc and deploys/previews
```

## Testing

E2E tests run against the production preview server on port `4173`, so build first:

```bash
npm run build
npm run test:e2e
```

Test assertions are data-driven: `tests/helpers/portfolio.ts` reads `VITE_PORTFOLIO_JSON_URL` if set (fetching the remote JSON), otherwise the bundled `src/data/portfolio.json`. To run the suite against a remote data file:

```powershell
$env:VITE_PORTFOLIO_JSON_URL = "https://example.com/portfolio.json"
npm run build
npx playwright test
```

## Deployment

Deployment targets Cloudflare Workers (static assets with SPA fallback).

```bash
npm run build
bash scripts/deploy.sh          # deploy
bash scripts/deploy.sh preview  # local Wrangler preview
```

- `scripts/deploy.sh` generates `wrangler.jsonc` from the project name and a compatibility date, then runs Wrangler. `wrangler.jsonc` is gitignored and must not be committed.
- Set `WORKER_NAME` or `COMPATIBILITY_DATE` to override the generated values.
- SPA routing uses `assets.not_found_handling: "single-page-application"` in the generated config — do not add a `public/_redirects` file.
- For a remote data source in CI/dashboard builds, set `VITE_PORTFOLIO_JSON_URL` as a build environment variable.

## Contributing

See [AGENTS.md](./AGENTS.md) for architecture notes, conventions (Conventional Commits, MUI `sx` styling, data-driven tests), and the verification checklist.
