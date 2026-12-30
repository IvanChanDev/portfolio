import axios, { type AxiosError } from 'axios'
import portfolioJson from '../data/portfolio.json'
import type { PortfolioData } from '../types/portfolio'

const REQUIRED_KEYS = ['personal', 'skills', 'projects', 'experience'] as const

const LOCAL_STORAGE_KEY = 'portfolio-json-url'

/**
 * Single seam between the app and its data source.
 *
 * Resolution order (first wins):
 * 1. localStorage key `portfolio-json-url` (runtime override — useful for
 *    side deployments, employer variants, or testing against a staging R2
 *    bucket without a rebuild).
 * 2. VITE_PORTFOLIO_JSON_URL (build-time env var, e.g. set in Cloudflare
 *    Pages dashboard for git-connected deploys).
 * 3. Bundled local `portfolio.json` (default).
 *
 * The fetched JSON is validated against the required top-level keys so a
 * malformed remote file produces a clear error instead of crashing deep
 * inside the views. TanStack Query handles retries, loading, and error
 * state — callers and views stay unchanged.
 */
export async function fetchPortfolio(signal?: AbortSignal): Promise<PortfolioData> {
  const url = resolvePortfolioUrl()
  if (!url) {
    return portfolioJson as PortfolioData
  }

  const combinedSignal =
    signal &&
    typeof AbortSignal !== 'undefined' &&
    'timeout' in AbortSignal
      ? AbortSignal.any([signal, AbortSignal.timeout(10_000)])
      : signal

  try {
    const response = await axios.get<unknown>(url, { signal: combinedSignal })
    validatePortfolioData(response.data)
    return response.data as PortfolioData
  } catch (error) {
    const axiosError = error as AxiosError<unknown>
    if (axiosError.isAxiosError) {
      throw new Error(
        axiosError.response
          ? `Failed to load portfolio data (${axiosError.response.status})`
          : `Failed to load portfolio data: ${axiosError.message}`,
      )
    }
    throw error
  }
}

/**
 * Resolve the portfolio URL in priority order.
 * Returns undefined when no remote source is configured (use bundled JSON).
 */
function resolvePortfolioUrl(): string | undefined {
  // Runtime override — survives redeploys, useful for side portfolios.
  if (typeof localStorage !== 'undefined') {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY)?.trim()
    if (stored) return stored
  }
  // Build-time env var — set in Cloudflare Pages dashboard for git builds.
  const buildTimeUrl = import.meta.env.VITE_PORTFOLIO_JSON_URL?.trim()
  if (buildTimeUrl) return buildTimeUrl
  return undefined
}

/**
 * Validate that the fetched JSON has the required top-level keys so a
 * malformed remote file fails fast with a clear message.
 */
function validatePortfolioData(data: unknown): asserts data is PortfolioData {
  if (data === null || typeof data !== 'object') {
    throw new Error('Portfolio data is not a JSON object')
  }
  const obj = data as Record<string, unknown>
  for (const key of REQUIRED_KEYS) {
    if (!(key in obj)) {
      throw new Error(`Portfolio data is missing required key: ${key}`)
    }
  }
}
