import { createTheme } from '@mui/material/styles'

export type ThemeMode = 'dark' | 'light'

export function createPortfolioTheme(mode: ThemeMode) {
  const isDark = mode === 'dark'

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#22d3ee' : '#0891b2',
        contrastText: isDark ? '#06222b' : '#ffffff',
      },
      secondary: { main: isDark ? '#a78bfa' : '#7c3aed' },
      background: {
        default: isDark ? '#0b1220' : '#f8fafc',
        paper: isDark ? '#111a2e' : '#ffffff',
      },
      text: {
        primary: isDark ? '#e8eef8' : '#0f172a',
        secondary: isDark ? '#94a3b8' : '#475569',
      },
      ...(isDark ? {} : { divider: 'rgba(15, 23, 42, 0.12)' }),
    },
    typography: {
      fontFamily: [
        'Inter',
        'Roboto',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'sans-serif',
      ].join(','),
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundImage: 'none',
            border: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } },
      },
    },
  })
}
