import { Box, Typography } from '@mui/material'
import { ProjectsTable } from '../components/ProjectsTable'
import { usePortfolio } from '../hooks/usePortfolio'

export function Projects() {
  const { data } = usePortfolio()
  if (!data) return null

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Projects
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 700 }}>
        Selected work — sort by column headers, search by name or technology,
        and follow the GitHub / live links.
      </Typography>
      <ProjectsTable projects={data.projects} />
    </Box>
  )
}
