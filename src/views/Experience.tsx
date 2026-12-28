import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { Box, Chip, Paper, Stack, Typography, useTheme } from '@mui/material'
import { usePortfolio } from '../hooks/usePortfolio'
import type { ExperienceItem } from '../types/portfolio'

interface TagColor {
  text: string
  border: string
  background: string
}

function makeTagColors(
  bases: string[],
  borderAlpha: string,
  backgroundAlpha: string,
): TagColor[] {
  return bases.map((base) => ({
    text: base,
    border: `${base}${borderAlpha}`,
    background: `${base}${backgroundAlpha}`,
  }))
}

const TAG_COLORS: Record<'dark' | 'light', TagColor[]> = {
  dark: makeTagColors(
    ['#22d3ee', '#a78bfa', '#f472b6', '#fbbf24', '#4ade80', '#fb923c', '#60a5fa', '#f87171'],
    '99',
    '1f',
  ),
  light: makeTagColors(
    ['#0e7490', '#6d28d9', '#be185d', '#b45309', '#15803d', '#c2410c', '#2563eb', '#dc2626'],
    '80',
    '14',
  ),
}

/** Stable name hash so a skill keeps the same colour across entries and reloads. */
function hashSkillName(name: string): number {
  let hash = 5381
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) + hash + name.charCodeAt(i)) >>> 0
  }
  return hash
}

/**
 * Assign each skill a palette colour by name hash, advancing past colours
 * already used in the same entry so tags within one entry never collide.
 */
function assignTagColors(skills: string[], palette: TagColor[]): Map<string, TagColor> {
  const used = new Set<number>()
  const colors = new Map<string, TagColor>()
  for (const skill of skills) {
    let index = hashSkillName(skill) % palette.length
    let attempts = 0
    while (used.has(index) && attempts < palette.length) {
      index = (index + 1) % palette.length
      attempts += 1
    }
    used.add(index)
    colors.set(skill, palette[index])
  }
  return colors
}

export function Experience() {
  const theme = useTheme()
  const { data } = usePortfolio()
  if (!data) return null

  const tagPalette = TAG_COLORS[theme.palette.mode]

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Experience
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 700 }}>
        Where I have worked and what I shipped there — skills used in each role
        are tagged below each entry.
      </Typography>

      <Box sx={{ position: 'relative', pl: { xs: 3, sm: 4 } }}>
        {/* Timeline rail */}
        <Box
          sx={{
            position: 'absolute',
            left: { xs: 7, sm: 11 },
            top: 8,
            bottom: 8,
            width: 2,
            bgcolor: 'divider',
          }}
        />
        <Stack spacing={3}>
          {data.experience.map((item: ExperienceItem) => {
            const tagColors = assignTagColors(item.skills, tagPalette)
            return (
              <Box key={item.id} sx={{ position: 'relative' }}>
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: -24 + 1, sm: -32 + 5 },
                    top: 24,
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    border: 3,
                    borderColor: 'background.default',
                    zIndex: 1,
                  }}
                />
                <Paper sx={{ p: { xs: 2.5, sm: 3 } }}>
                  <Stack spacing={1.5}>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      alignItems={{ xs: 'flex-start', sm: 'baseline' }}
                      gap={1}
                    >
                      <Box>
                        <Typography variant="h6">{item.role}</Typography>
                        <Typography color="primary" fontWeight={600}>
                          {item.company}
                        </Typography>
                      </Box>
                      <Chip
                        icon={<CalendarMonthIcon />}
                        label={`${item.startDate} — ${item.endDate}`}
                        variant="outlined"
                        size="small"
                      />
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={0.5} color="text.secondary">
                      <LocationOnIcon fontSize="small" />
                      <Typography variant="body2">{item.location}</Typography>
                    </Stack>

                    <Typography>{item.summary}</Typography>

                    <Stack component="ul" spacing={0.75} sx={{ m: 0, pl: 2.5 }}>
                      {item.achievements.map((achievement) => (
                        <Typography component="li" key={achievement}>
                          {achievement}
                        </Typography>
                      ))}
                    </Stack>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {item.skills.map((skill) => {
                        const tagColor = tagColors.get(skill)
                        return (
                          <Chip
                            key={skill}
                            label={skill}
                            size="small"
                            variant="outlined"
                            sx={{
                              color: tagColor?.text,
                              borderColor: tagColor?.border,
                              backgroundColor: tagColor?.background,
                            }}
                          />
                        )
                      })}
                    </Stack>
                  </Stack>
                </Paper>
              </Box>
            )
          })}
        </Stack>
      </Box>
    </Box>
  )
}
