export interface SocialLink {
  label: string
  url: string
}

export interface Stat {
  label: string
  value: string
}

export interface Personal {
  name: string
  role: string
  tagline: string
  summary: string
  location: string
  email: string
  availability: string
  stats: Stat[]
  socials: SocialLink[]
}

export interface About {
  bio: string[]
  highlights: string[]
}

export interface Skill {
  name: string
  category: string
  /** 0–100 */
  proficiency: number
  years: number
}

export interface Project {
  id: string
  title: string
  description: string
  stack: string[]
  type: string
  year: number
  github?: string
  live?: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  startDate: string
  endDate: string
  summary: string
  achievements: string[]
  skills: string[]
}

export interface ModePalette {
  primary: string
  secondary: string
}

export interface BackgroundConfig {
  effect?: 'aurora' | 'none'
  /** 0–1, scales ambient and cursor-glow opacity. */
  intensity?: number
  interactive?: boolean
}

export interface ThemeConfig {
  defaultMode?: 'dark' | 'light'
  dark?: ModePalette
  light?: ModePalette
  background?: BackgroundConfig
}

export interface PortfolioData {
  personal: Personal
  about: About
  skills: Skill[]
  projects: Project[]
  experience: ExperienceItem[]
  theme?: ThemeConfig
}
