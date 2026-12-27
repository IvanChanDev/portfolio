import { create } from 'zustand'

interface AppState {
  mobileNavOpen: boolean
  /** Kept here (not local state) so the Projects filter survives navigating away and back. */
  projectSearch: string
  setMobileNavOpen: (open: boolean) => void
  toggleMobileNav: () => void
  setProjectSearch: (value: string) => void
}

export const useAppStore = create<AppState>()((set) => ({
  mobileNavOpen: false,
  projectSearch: '',
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
  setProjectSearch: (value) => set({ projectSearch: value }),
}))
