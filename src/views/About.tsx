import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import GitHubIcon from '@mui/icons-material/GitHub'
import LanguageIcon from '@mui/icons-material/Language'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import MailIcon from '@mui/icons-material/Mail'
import TwitterIcon from '@mui/icons-material/Twitter'
import HandshakeIcon from '@mui/icons-material/Handshake'
import WorkIcon from '@mui/icons-material/Work'
import {
  Avatar,
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useNavigate } from '@tanstack/react-router'
import { usePortfolio } from '../hooks/usePortfolio'
import type { SocialLink } from '../types/portfolio'

function socialIcon(label: string) {
  switch (label.toLowerCase()) {
    case 'github':
      return <GitHubIcon />
    case 'linkedin':
      return <LinkedInIcon />
    case 'twitter':
      return <TwitterIcon />
    default:
      return <LanguageIcon />
  }
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function About() {
  const navigate = useNavigate()
  // Layout only renders routes once this query has succeeded, so data is cached here.
  const { data } = usePortfolio()
  if (!data) return null
  const { personal, about } = data

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Stack spacing={3}>
        <Paper sx={{ p: { xs: 3, sm: 5 } }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems={{ xs: 'flex-start', sm: 'center' }}>
            <Avatar
              sx={{
                width: 96,
                height: 96,
                fontSize: 36,
                fontWeight: 700,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
              }}
            >
              {initials(personal.name)}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" color="primary" fontWeight={700} gutterBottom>
                {personal.availability}
              </Typography>
              <Typography variant="h3" gutterBottom>
                {personal.name}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {personal.role} — {personal.tagline}
              </Typography>
              <Stack direction="row" alignItems="center" spacing={0.5} color="text.secondary">
                <LocationOnIcon fontSize="small" />
                <Typography variant="body2">{personal.location}</Typography>
              </Stack>
            </Box>
          </Stack>

          <Typography sx={{ mt: 3, maxWidth: 760 }}>{personal.summary}</Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 3 }}>
            {personal.socials.map((social: SocialLink) => (
              <IconButton
                key={social.label}
                component="a"
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}
              >
                {socialIcon(social.label)}
              </IconButton>
            ))}
            <IconButton
              component="a"
              href={`mailto:${personal.email}`}
              aria-label="Email"
              sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}
            >
              <MailIcon />
            </IconButton>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<WorkIcon />}
              onClick={() => void navigate({ to: '/projects' })}
            >
              View Projects
            </Button>
            <Button
              variant="outlined"
              startIcon={<HandshakeIcon />}
              onClick={() => void navigate({ to: '/contact' })}
            >
              Get in Touch
            </Button>
          </Stack>
        </Paper>

        <Grid container spacing={2}>
          {personal.stats.map((stat) => (
            <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
              <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <Typography variant="h4" color="primary">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper sx={{ p: { xs: 3, sm: 4 } }}>
          <Typography variant="h5" gutterBottom>
            About Me
          </Typography>
          <Stack spacing={2}>
            {about.bio.map((paragraph) => (
              <Typography key={paragraph.slice(0, 32)} sx={{ maxWidth: 820 }}>
                {paragraph}
              </Typography>
            ))}
          </Stack>
          <Stack spacing={1.25} sx={{ mt: 3 }}>
            {about.highlights.map((highlight) => (
              <Stack key={highlight} direction="row" spacing={1.25} alignItems="flex-start">
                <CheckCircleIcon color="primary" fontSize="small" sx={{ mt: 0.25 }} />
                <Typography>{highlight}</Typography>
              </Stack>
            ))}
          </Stack>
          <Box sx={{ mt: 3 }}>
            <Chip label={`Email: ${personal.email}`} variant="outlined" component="a" href={`mailto:${personal.email}`} clickable />
          </Box>
        </Paper>
      </Stack>
    </Box>
  )
}
