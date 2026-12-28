import { Box, useTheme } from '@mui/material'
import { useEffect, useRef } from 'react'
import type { BackgroundConfig } from '../types/portfolio'
import './BackgroundEffects.css'

function clampIntensity(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return 0.6
  return Math.min(1, Math.max(0, value))
}

function CursorGlow({ color, opacity }: { color: string; opacity: number }) {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return

    let frame = 0
    let pending = false
    let x = -600
    let y = -600

    const apply = () => {
      pending = false
      glow.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`
      glow.style.opacity = '1'
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      x = event.clientX
      y = event.clientY
      if (!pending) {
        pending = true
        frame = requestAnimationFrame(apply)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Box
      ref={glowRef}
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 55%)`,
        opacity: 0,
        transition: 'opacity 0.6s ease',
        willChange: 'transform',
        // The element's own opacity is driven by pointer movement; scale the
        // colour strength via the gradient alpha instead (see below).
        filter: `opacity(${opacity})`,
      }}
    />
  )
}

/**
 * Ambient + interactive background layers, driven by the site theme in the
 * portfolio data. The two layers are independent: `effect: "aurora"` renders
 * drifting blobs, `interactive: true` renders the cursor glow — either can
 * run without the other. Colours come from the active MUI palette, so each
 * deployment's theme recolours the background automatically.
 */
export function BackgroundEffects({ background }: { background?: BackgroundConfig }) {
  const theme = useTheme()

  const intensity = clampIntensity(background?.intensity)
  const isDark = theme.palette.mode === 'dark'
  const ambientOpacity = intensity * (isDark ? 1 : 0.55)
  const showAmbient = background?.effect === 'aurora'
  // Deliberately not gated on prefers-reduced-motion: the owner opts into
  // these ambient effects site-wide via the theme config in portfolio data.
  const showGlow = background?.interactive === true

  if (!showAmbient && !showGlow) return null

  const blobBase = {
    position: 'absolute' as const,
    borderRadius: '50%',
    filter: 'blur(90px)',
    willChange: 'transform',
  }

  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {showAmbient && (
        <>
          <Box
            className="background-blob-a"
            sx={{
              ...blobBase,
              width: '55vmax',
              height: '55vmax',
              top: '-20%',
              left: '-10%',
              background: `radial-gradient(circle, ${theme.palette.primary.main} 0%, transparent 65%)`,
              opacity: ambientOpacity * 0.5,
            }}
          />
          <Box
            className="background-blob-b"
            sx={{
              ...blobBase,
              width: '50vmax',
              height: '50vmax',
              bottom: '-25%',
              right: '-10%',
              background: `radial-gradient(circle, ${theme.palette.secondary.main} 0%, transparent 65%)`,
              opacity: ambientOpacity * 0.45,
            }}
          />
          <Box
            className="background-blob-c"
            sx={{
              ...blobBase,
              width: '35vmax',
              height: '35vmax',
              top: '35%',
              left: '55%',
              background: `radial-gradient(circle, ${theme.palette.primary.main} 0%, transparent 65%)`,
              opacity: ambientOpacity * 0.3,
            }}
          />
        </>
      )}
      {showGlow && (
        <CursorGlow color={theme.palette.primary.main} opacity={Math.min(0.15, intensity * 0.25)} />
      )}
    </Box>
  )
}
