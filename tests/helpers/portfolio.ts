import { createRequire } from 'module'
import type { PortfolioData } from '../../src/types/portfolio'

const require = createRequire(import.meta.url)

export async function fetchPortfolioData(): Promise<PortfolioData> {
  const url = process.env.VITE_PORTFOLIO_JSON_URL
  if (url) {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to load portfolio data from ${url} (${response.status})`)
    }
    return (await response.json()) as PortfolioData
  }
  return require('../../src/data/portfolio.json') as PortfolioData
}
