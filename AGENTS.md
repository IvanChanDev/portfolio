# AGENTS.md

Personal portfolio SPA — data-driven from a single JSON file (local or remote).

## Stack

- Vite 8 + React 19 + TypeScript (strict, `verbatimModuleSyntax`)
- MUI 7 (`@mui/material`, `@mui/icons-material`, Emotion)
- TanStack Router / Query / Table
- Zustand (UI state), axios (data fetching)
- Playwright (Chromium) for E2E
- oxlint for linting
- Cloudflare Workers for deployment (static assets + SPA fallback)

Node is pinned in `mise.toml` (`node = "26"`). If your shell isn't activated, prefix commands with `mise exec --`.

## Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Type-check + build | `npm run build` (`tsc -b && vite build`) |
| Lint | `npm run lint` (`oxlint`) |
| Preview build | `npm run preview` (port 4173) |
| E2E tests | `npm run test:e2e` (also `:ui`, `:headed`) |
| Deploy | `bash scripts/deploy.sh` (`WORKER_NAME` / `COMPATIBILITY_DATE` optional) |

Playwright starts `npm run preview` on port 4173, so **`npm run build` must run before `npm run test:e2e`**.

## Architecture

- `src/router.tsx` — routes: `/` (About), `/skills`, `/projects`, `/experience`, `/contact`
- `src/api/portfolioApi.ts` — single data seam. URL resolution (first wins):
  1. `localStorage['portfolio-json-url']` (runtime override)
  2. `VITE_PORTFOLIO_JSON_URL` (build-time env var)
  3. bundled `src/data/portfolio.json`
  Validates required top-level keys (`personal`, `skills`, `projects`, `experience`) only.
- `src/hooks/usePortfolio.ts` — TanStack Query wrapper, key `['portfolio']`, 5-min stale time (server state)
- `src/store/useAppStore.ts` — Zustand UI state; only `themeMode` is persisted (key `portfolio-theme`)
- `src/theme.ts` / `src/App.tsx` — MUI theme built from JSON `theme` config; invalid palette hex falls back to defaults
- `src/utils/tagColors.ts` — deterministic djb2 tag colors with collision avoidance; reuse it for new tag lists
- `src/components/ProjectsTable.tsx` — TanStack Table; search/sort/pagination; `github` and `live` links are optional per project
- `src/components/BackgroundEffects.tsx` + `.css` — aurora blobs and cursor glow (CSS keyframes live in the `.css` file because Emotion `keyframes` via `sx` did not inject usable rules)
- `tests/helpers/portfolio.ts` — loads test data from `VITE_PORTFOLIO_JSON_URL` if set, else bundled JSON
- `scripts/deploy.sh` — generates `wrangler.jsonc` (gitignored) then deploys/previews via Wrangler

## Conventions

- **Commits:** Conventional Commits — `<type>(scope): description` (e.g. `fix(projects): widen rows-per-page select so label fits`). Leave changes uncommitted and suggest a commit message unless explicitly asked to commit/push.
- **TypeScript:** strict; use `import type` for type-only imports (`verbatimModuleSyntax`); no unused locals/parameters.
- **Styling:** MUI `sx` prop for component styling; keep existing patterns in nearby code.
- **Tests:** assertions must stay data-driven from `portfolio.json` (local or remote) — no hardcoded names, URLs, titles, or counts. Handle optional fields gracefully. Keep tests deterministic (clear persisted state where needed).
- Keep changes minimal and consistent with surrounding style; don't add unrelated refactors or docs.

## Gotchas / Don'ts

- **Do not commit `wrangler.jsonc`** — it is generated at deploy time and gitignored. `dist/`, `playwright-report/`, `test-results/` are also ignored.
- **Do not re-add `public/_redirects`** — SPA fallback is provided by `assets.not_found_handling: "single-page-application"` in the generated Wrangler config (the Cloudflare Pages `_redirects` rule caused an error loop and was removed).
- **Do not gate the aurora background or cursor glow on `prefers-reduced-motion`** — the owner explicitly wants them visible regardless of OS/browser reduced-motion settings.
- `VITE_PORTFOLIO_JSON_URL` is **inlined at build time**. Changing it requires rebuilding before preview/E2E. To test against remote JSON: set the env var, run `npm run build`, then `npx playwright test`; afterwards clear it and rebuild if you need local `dist/`.
- `src/data/portfolio.json` holds placeholder content only; real deployment data lives remotely (R2 bucket). Do not commit deployment data or remote URLs.
- Known pre-existing lint warning (not an error): `react(incompatible-library)` for TanStack Table in `ProjectsTable.tsx`.

## Verification

Before finishing a change:

1. `npm run lint` — no new warnings/errors
2. `npm run build` — TypeScript + Vite pass
3. `npx playwright test` (or the relevant spec) — remember to build first; rebuild with `VITE_PORTFOLIO_JSON_URL` set if you touched data-driven assertions
4. Confirm `git status` shows only intended files (no `wrangler.jsonc`, `dist/`, test artifacts)
