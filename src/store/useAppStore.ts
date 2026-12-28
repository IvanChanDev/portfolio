import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ThemeMode } from '../theme'

interface AppState {
  mobileNavOpen: boolean
  /** Kept here (not local state) so the Projects filter survives navigating away and back. */
  projectSearch: string
  /** Null = no explicit user choice yet; fall back to the site theme's defaultMode. */
  themeMode: ThemeMode | null
  setMobileNavOpen: (open: boolean) => void
  toggleMobileNav: () => void
  setProjectSearch: (value: string) => void
  toggleTheme: (effectiveMode: ThemeMode) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      mobileNavOpen: false,
      projectSearch: '',
      themeMode: null,
      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
      toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
      setProjectSearch: (value) => set({ projectSearch: value }),
      toggleTheme: (effectiveMode) =>
        set({ themeMode: effectiveMode === 'dark' ? 'light' : 'dark' }),
    }),
    {
      name: 'portfolio-theme',
      partialize: (state) => ({ themeMode: state.themeMode }) as AppState,
    },
  ),
)
