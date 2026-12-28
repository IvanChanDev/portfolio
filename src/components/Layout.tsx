import ArticleIcon from '@mui/icons-material/Article'
import CodeIcon from '@mui/icons-material/Code'
import ContactMailIcon from '@mui/icons-material/ContactMail'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import FolderOpenIcon from '@mui/icons-material/FolderOpen'
import LightModeIcon from '@mui/icons-material/LightMode'
import HistoryIcon from '@mui/icons-material/History'
import MenuIcon from '@mui/icons-material/Menu'
import PersonIcon from '@mui/icons-material/Person'
import {
  Alert,
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import { Outlet, useNavigate, useRouterState } from '@tanstack/react-router'
import type { ReactElement } from 'react'
import { BackgroundEffects } from './BackgroundEffects'
import { usePortfolio } from '../hooks/usePortfolio'
import { useAppStore } from '../store/useAppStore'
const DRAWER_WIDTH = 260

interface NavItem {
  label: string
  to: string
  icon: ReactElement
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', to: '/', icon: <PersonIcon /> },
  { label: 'Skills', to: '/skills', icon: <CodeIcon /> },
  { label: 'Projects', to: '/projects', icon: <FolderOpenIcon /> },
  { label: 'Experience', to: '/experience', icon: <HistoryIcon /> },
  { label: 'Contact', to: '/contact', icon: <ContactMailIcon /> },
]

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function LoadingSkeleton() {
  return (
    <Stack spacing={2} sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Skeleton variant="text" width="40%" height={56} />
      <Skeleton variant="text" width="70%" />
      <Skeleton variant="rounded" height={180} />
      <Skeleton variant="rounded" height={180} />
    </Stack>
  )
}

export function Layout() {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const { data, isPending, isError, refetch } = usePortfolio()
  const mobileNavOpen = useAppStore((state) => state.mobileNavOpen)
  const setMobileNavOpen = useAppStore((state) => state.setMobileNavOpen)
  const toggleMobileNav = useAppStore((state) => state.toggleMobileNav)
  const themeMode = useAppStore((state) => state.themeMode)
  const toggleTheme = useAppStore((state) => state.toggleTheme)

  const currentLabel =
    NAV_ITEMS.find((item) => item.to === pathname)?.label ?? 'Portfolio'

  const goTo = (to: string) => {
    setMobileNavOpen(false)
    void navigate({ to })
  }

  const siteDefaultMode = data?.theme?.defaultMode === 'light' ? 'light' : 'dark'
  const effectiveThemeMode = themeMode ?? siteDefaultMode

  const themeToggleLabel =
    effectiveThemeMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  const themeToggle = (
    <Tooltip title={themeToggleLabel}>
      <IconButton onClick={() => toggleTheme(effectiveThemeMode)} aria-label={themeToggleLabel}>
        {effectiveThemeMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  )

  const navContent = (
    <Stack sx={{ height: '100%' }}>
      <Stack alignItems="center" spacing={1.5} sx={{ px: 3, py: 4 }}>
        <Avatar
          sx={{
            width: 72,
            height: 72,
            fontSize: 26,
            fontWeight: 700,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
          }}
        >
          {data ? initials(data.personal.name) : <ArticleIcon />}
        </Avatar>
        <Typography variant="h6" align="center" noWrap sx={{ maxWidth: '100%' }}>
          {data?.personal.name ?? 'Your Name'}
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          {data?.personal.role ?? 'Developer'}
        </Typography>
      </Stack>
      <Divider />
      <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item.to} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={pathname === item.to}
              onClick={() => goTo(item.to)}
              sx={{ borderRadius: 2 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ px: 3, py: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="caption" color="text.secondary">
            Data: local JSON via TanStack Query
          </Typography>
          {themeToggle}
        </Stack>
      </Box>
    </Stack>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <BackgroundEffects background={data?.theme?.background} />
      {/* Desktop sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        {navContent}
      </Drawer>

      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        {navContent}
      </Drawer>

      <Box
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <AppBar
          position="sticky"
          color="transparent"
          elevation={0}
          sx={{
            display: { xs: 'block', md: 'none' },
            bgcolor: 'background.default',
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Toolbar>
            <IconButton
              edge="start"
              aria-label="Open navigation"
              onClick={toggleMobileNav}
              sx={{ mr: 1 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              {currentLabel}
            </Typography>
            {themeToggle}
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flexGrow: 1 }}>
          {isPending ? (
            <LoadingSkeleton />
          ) : isError || !data ? (
            <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 700, mx: 'auto' }}>
              <Alert
                severity="error"
                action={
                  <Button color="inherit" size="small" onClick={() => void refetch()}>
                    Retry
                  </Button>
                }
              >
                Could not load portfolio data. Please try again.
              </Alert>
            </Box>
          ) : (
            <Outlet />
          )}
        </Box>
      </Box>
    </Box>
  )
}
