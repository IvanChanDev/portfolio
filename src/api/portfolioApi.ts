import portfolioJson from '../data/portfolio.json'
import type { PortfolioData } from '../types/portfolio'

/**
 * Single seam between the app and its data source.
 * Today it resolves the bundled local JSON; to move to a remote Web API,
 * replace the body with a fetch (e.g. `${import.meta.env.VITE_API_URL}/portfolio`)
 * — callers (TanStack Query) and views stay unchanged.
 */
export async function fetchPortfolio(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _signal?: AbortSignal,
): Promise<PortfolioData> {
  return portfolioJson as PortfolioData
}
