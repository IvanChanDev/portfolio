import GitHubIcon from '@mui/icons-material/GitHub'
import LanguageIcon from '@mui/icons-material/Language'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import MailIcon from '@mui/icons-material/Mail'
import SendIcon from '@mui/icons-material/Send'
import TwitterIcon from '@mui/icons-material/Twitter'
import {
  Alert,
  Box,
  Button,
  Grid,
  IconButton,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { usePortfolio } from '../hooks/usePortfolio'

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

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

export function Contact() {
  const { data } = usePortfolio()
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  if (!data) return null
  const { personal } = data

  const update =
    (field: keyof FormValues) =>
    (event: { target: { value: string } }) => {
      setValues((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
    }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Name is required'
    if (!values.email.trim()) nextErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      nextErrors.email = 'Enter a valid email address'
    if (!values.message.trim()) nextErrors.message = 'Message is required'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const subject =
      values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
    const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Contact
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 700 }}>
        Have a role, a project, or just a question? Send a message — it opens
        your email client addressed to me, no account needed.
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={2}>
            <Paper sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <MailIcon color="primary" />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography fontWeight={600}>Email</Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      component="a"
                      href={`mailto:${personal.email}`}
                      sx={{ overflowWrap: 'anywhere' }}
                    >
                      {personal.email}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <LocationOnIcon color="primary" />
                  <Box>
                    <Typography fontWeight={600}>Location</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {personal.location}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Paper>
            <Paper sx={{ p: 3 }}>
              <Typography fontWeight={600} gutterBottom>
                Elsewhere
              </Typography>
              <Stack direction="row" spacing={1}>
                {personal.socials.map((social) => (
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
              </Stack>
            </Paper>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2.5, sm: 4 } }} noValidate>
            <Stack spacing={2.5}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}>
                <TextField
                  label="Your name"
                  required
                  fullWidth
                  value={values.name}
                  onChange={update('name')}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                />
                <TextField
                  label="Your email"
                  required
                  type="email"
                  fullWidth
                  value={values.email}
                  onChange={update('email')}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                />
              </Stack>
              <TextField
                label="Subject"
                fullWidth
                value={values.subject}
                onChange={update('subject')}
                error={Boolean(errors.subject)}
                helperText={errors.subject}
              />
              <TextField
                label="Message"
                required
                multiline
                minRows={5}
                fullWidth
                value={values.message}
                onChange={update('message')}
                error={Boolean(errors.message)}
                helperText={errors.message}
              />
              <Box>
                <Button type="submit" variant="contained" size="large" startIcon={<SendIcon />}>
                  Send Message
                </Button>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar open={sent} autoHideDuration={6000} onClose={() => setSent(false)}>
        <Alert severity="success" onClose={() => setSent(false)} sx={{ width: '100%' }}>
          Opening your email client — just hit send there to deliver the message.
        </Alert>
      </Snackbar>
    </Box>
  )
}
