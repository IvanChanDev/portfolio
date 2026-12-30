import { alpha, createTheme } from '@mui/material/styles'
import type { ThemeConfig } from './types/portfolio'

export type ThemeMode = 'dark' | 'light'

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/

function validHex(value: string | undefined, fallback: string): string {
  return value !== undefined && HEX_COLOR.test(value) ? value : fallback
}

const DEFAULT_PALETTES: Record<ThemeMode, { primary: string; secondary: string }> = {
  dark: { primary: '#22d3ee', secondary: '#a78bfa' },
  light: { primary: '#0891b2', secondary: '#7c3aed' },
}

export function createPortfolioTheme(mode: ThemeMode, siteTheme?: ThemeConfig) {
  const isDark = mode === 'dark'
  const defaults = DEFAULT_PALETTES[mode]
  const sitePalette = isDark ? siteTheme?.dark : siteTheme?.light

  const primaryMain = validHex(sitePalette?.primary, defaults.primary)
  const secondaryMain = validHex(sitePalette?.secondary, defaults.secondary)
  // When the site supplies its own primary, let MUI derive contrastText from
  // its luminance; keep the hand-tuned contrast colours for the defaults.
  const primary =
    sitePalette?.primary !== undefined && HEX_COLOR.test(sitePalette.primary)
      ? { main: primaryMain }
      : {
          main: primaryMain,
          contrastText: isDark ? '#06222b' : '#ffffff',
        }

  return createTheme({
    palette: {
      mode,
      primary,
      secondary: { main: secondaryMain },
      background: {
        default: isDark ? '#0b1220' : '#f8fafc',
        paper: alpha(isDark ? '#111a2e' : '#ffffff', 0.3),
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
