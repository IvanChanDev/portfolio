import { CssBaseline, ThemeProvider } from '@mui/material'
import { RouterProvider } from '@tanstack/react-router'
import { useMemo } from 'react'
import { router } from './router'
import { useAppStore } from './store/useAppStore'
import { createPortfolioTheme } from './theme'

export function App() {
  const themeMode = useAppStore((state) => state.themeMode)
  const theme = useMemo(() => createPortfolioTheme(themeMode), [themeMode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}
