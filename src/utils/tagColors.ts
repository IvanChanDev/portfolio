export interface TagColor {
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

export const TAG_COLORS: Record<'dark' | 'light', TagColor[]> = {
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

/** Stable name hash (djb2) so a tag keeps the same colour across entries and reloads. */
export function hashTagName(name: string): number {
  let hash = 5381
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) + hash + name.charCodeAt(i)) >>> 0
  }
  return hash
}

/**
 * Assign each tag a palette colour by name hash, advancing past colours
 * already used in the same group so tags within one group never collide.
 */
export function assignTagColors(tags: string[], palette: TagColor[]): Map<string, TagColor> {
  const used = new Set<number>()
  const colors = new Map<string, TagColor>()
  for (const tag of tags) {
    let index = hashTagName(tag) % palette.length
    let attempts = 0
    while (used.has(index) && attempts < palette.length) {
      index = (index + 1) % palette.length
      attempts += 1
    }
    used.add(index)
    colors.set(tag, palette[index])
  }
  return colors
}
