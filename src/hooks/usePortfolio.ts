import { useQuery } from '@tanstack/react-query'
import { fetchPortfolio } from '../api/portfolioApi'
import type { PortfolioData } from '../types/portfolio'

/** Async server-state (the portfolio data) via TanStack Query. UI state lives in Zustand instead. */
export function usePortfolio() {
  return useQuery<PortfolioData>({
    queryKey: ['portfolio'],
    queryFn: ({ signal }) => fetchPortfolio(signal),
    staleTime: 5 * 60 * 1000,
  })
}
