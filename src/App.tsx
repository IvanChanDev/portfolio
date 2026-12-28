import { CssBaseline, ThemeProvider } from '@mui/material'
import { RouterProvider } from '@tanstack/react-router'
import { useMemo } from 'react'
import { usePortfolio } from './hooks/usePortfolio'
import { router } from './router'
import { useAppStore } from './store/useAppStore'
import { createPortfolioTheme } from './theme'
import type { ThemeMode } from './theme'

export function App() {
  const userThemeMode = useAppStore((state) => state.themeMode)
  // Same query key as Layout's usePortfolio — React Query deduplicates the fetch.
  const { data } = usePortfolio()

  const siteTheme = data?.theme
  const theme = useMemo(() => {
    const siteDefault: ThemeMode = siteTheme?.defaultMode === 'light' ? 'light' : 'dark'
    const effectiveMode = userThemeMode ?? siteDefault
    return createPortfolioTheme(effectiveMode, siteTheme)
  }, [userThemeMode, siteTheme])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}
