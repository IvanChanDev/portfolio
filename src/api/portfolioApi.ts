import portfolioJson from '../data/portfolio.json'
import type { PortfolioData } from '../types/portfolio'

/**
 * Single seam between the app and its data source.
 *
 * When VITE_PORTFOLIO_JSON_URL is set at build time (e.g. a JSON object in a
 * public Cloudflare R2 bucket), the portfolio data is fetched from there —
 * used for side deployments with data that lives outside this repo.
 * Otherwise the bundled local JSON is used, so the main Git-connected
 * deployment needs no configuration. Callers (TanStack Query) and views
 * stay unchanged either way.
 */
export async function fetchPortfolio(signal?: AbortSignal): Promise<PortfolioData> {
  const remoteUrl = import.meta.env.VITE_PORTFOLIO_JSON_URL?.trim()
  if (remoteUrl) {
    const response = await fetch(remoteUrl, { signal })
    if (!response.ok) {
      throw new Error(`Failed to load portfolio data (${response.status})`)
    }
    return (await response.json()) as PortfolioData
  }
  return portfolioJson as PortfolioData
}
