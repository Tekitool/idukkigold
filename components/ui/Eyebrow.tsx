import React from 'react'

interface EyebrowProps {
  children: React.ReactNode
  /** Color tone. `clay` (warm earth) is the default — `palm` for greens. */
  tone?: 'clay' | 'palm' | 'muted'
  as?: 'p' | 'span' | 'div'
  className?: string
}

const TONE_COLOR = {
  clay:  'var(--c-clay-roasted)',
  palm:  'var(--c-palm-forest)',
  muted: 'var(--text-muted)',
}

/**
 * Small uppercase tracking label used above headlines.
 * Replaces ad-hoc inline-styled `.caption` blocks throughout the homepage.
 */
export default function Eyebrow({
  children,
  tone = 'clay',
  as: Tag = 'p',
  className = '',
}: EyebrowProps) {
  const TagComponent = Tag as React.ElementType
  return (
    <TagComponent
      className={className}
      style={{
        fontFamily: 'var(--font-recia), system-ui, sans-serif',
        fontSize: '12px',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        fontWeight: 600,
        color: TONE_COLOR[tone],
        lineHeight: 1.4,
        margin: 0,
      }}
    >
      {children}
    </TagComponent>
  )
}
