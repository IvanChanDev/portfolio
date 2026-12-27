import { Box, Chip, Grid, LinearProgress, Paper, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { usePortfolio } from '../hooks/usePortfolio'
import type { Skill } from '../types/portfolio'

const ALL = 'All'

export function Skills() {
  const { data } = usePortfolio()
  const [category, setCategory] = useState(ALL)

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set((data?.skills ?? []).map((skill) => skill.category)))],
    [data],
  )

  const visible = useMemo(
    () =>
      category === ALL
        ? (data?.skills ?? [])
        : (data?.skills ?? []).filter((skill) => skill.category === category),
    [category, data],
  )

  if (!data) return null

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Skills
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 700 }}>
        Tools and technologies I use day to day — grouped by area. Proficiency is
        self-assessed; years reflect professional use.
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
        {categories.map((item) => (
          <Chip
            key={item}
            label={item}
            clickable
            color={category === item ? 'primary' : 'default'}
            variant={category === item ? 'filled' : 'outlined'}
            onClick={() => setCategory(item)}
          />
        ))}
      </Stack>

      <Grid container spacing={2}>
        {visible.map((skill: Skill) => (
          <Grid key={`${skill.category}-${skill.name}`} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Paper sx={{ p: 2.5, height: '100%' }}>
              <Stack spacing={1.25}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1}>
                  <Typography fontWeight={600}>{skill.name}</Typography>
                  <Chip label={`${skill.years}y`} size="small" variant="outlined" />
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  {skill.category}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={skill.proficiency}
                  sx={{ height: 8, borderRadius: 4 }}
                  aria-label={`${skill.name} proficiency ${skill.proficiency}%`}
                />
                <Typography variant="body2" color="text.secondary">
                  {skill.proficiency}%
                </Typography>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {visible.length === 0 && (
        <Typography color="text.secondary">No skills in this category yet.</Typography>
      )}
    </Box>
  )
}
