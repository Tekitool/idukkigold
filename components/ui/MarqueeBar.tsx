'use client'

import React from 'react'

interface MarqueeBarProps {
  /** Strings to scroll horizontally. Will be duplicated for a seamless loop. */
  items: readonly string[]
  /** Element rendered between each item (e.g. an icon). Provide as a JSX node. */
  separator?: React.ReactNode
  /** Marquee bar background color. Defaults to deep palm. */
  background?: string
  /** Text color. Defaults to coconut milk for contrast on dark backgrounds. */
  textColor?: string
  /**
   * Edge vignette color — the strip darkens toward the left/right edges with
   * a soft gradient. Defaults to a slightly darker palm so the fade blends
   * INTO the bar (not OUT to the page background).
   */
  vignetteColor?: string
  /** Total scroll duration in seconds for one full loop. */
  durationSeconds?: number
  /** Pause animation when hovered. */
  pauseOnHover?: boolean
  /** Vertical padding. */
  verticalPadding?: string
  /** Optional id for anchor links. */
  id?: string
  /** ARIA label for screen-readers (the list itself is also exposed in an sr-only list). */
  ariaLabel?: string
}

/* ════════════════════════════════════════════════════════════════════════════
   MarqueeBar
   ────────────────────────────────────────────────────────────────────────────
   A reusable horizontal-scrolling band of text items with separators.
   Designed for the dark-strip trust/certification bar pattern used by
   premium food brands (Sweetgreen, Huel, Bayara). The edges darken into
   the bar's own background colour for a clean inset-tunnel effect, rather
   than fading to transparent (which leaks the page background).
   ════════════════════════════════════════════════════════════════════════════ */

export default function MarqueeBar({
  items,
  separator,
  background = 'var(--c-palm-deep)',
  textColor = 'var(--c-coconut-milk)',
  vignetteColor = '#072018', /* darker than --c-palm-deep (#0F3B2E) */
  durationSeconds = 55,
  pauseOnHover = true,
  verticalPadding = 'clamp(14px, 2vw, 20px)',
  id,
  ariaLabel = 'Trust certifications',
}: MarqueeBarProps) {
  // Build a single pass of slots: [text, separator, text, separator, …]
  // Then duplicate the whole pass so the -50% translate loop is seamless.
  type Slot =
    | { type: 'text'; key: string; value: string }
    | { type: 'sep';  key: string }

  const singlePass: Slot[] = items.flatMap((value, i) => {
    const slots: Slot[] = [{ type: 'text', key: `t-${i}`, value }]
    if (separator) slots.push({ type: 'sep', key: `s-${i}` })
    return slots
  })
  const doubledPass: Slot[] = [
    ...singlePass.map((s) => ({ ...s, key: `a-${s.key}` })),
    ...singlePass.map((s) => ({ ...s, key: `b-${s.key}` })),
  ]

  return (
    <div
      id={id}
      role="region"
      aria-label={ariaLabel}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background,
        borderTop: '1px solid rgba(0,0,0,0.15)',
        borderBottom: '1px solid rgba(0,0,0,0.15)',
        padding: `${verticalPadding} 0`,
      }}
    >
      {/* Scrolling track */}
      <div
        className="marquee-track"
        suppressHydrationWarning
        onMouseEnter={
          pauseOnHover
            ? (e) => (e.currentTarget.style.animationPlayState = 'paused')
            : undefined
        }
        onMouseLeave={
          pauseOnHover
            ? (e) => (e.currentTarget.style.animationPlayState = 'running')
            : undefined
        }
        style={{
          display: 'flex',
          alignItems: 'center',
          width: 'max-content',
          animation: `marqueeScroll ${durationSeconds}s linear infinite`,
        }}
      >
        {doubledPass.map((slot) =>
          slot.type === 'sep' ? (
            <span key={slot.key} aria-hidden="true" style={{ display: 'inline-flex' }}>
              {separator}
            </span>
          ) : (
            <span
              key={slot.key}
              style={{
                flexShrink: 0,
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-recia), system-ui, sans-serif',
                fontSize: 'clamp(11px, 1.2vw, 13px)',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: textColor,
              }}
            >
              {slot.value}
            </span>
          )
        )}
      </div>

      {/* Edge vignettes — fade INTO a slightly darker palm so it looks like
          a tunnel rather than leaking the page background. */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 'clamp(60px, 8vw, 140px)',
          pointerEvents: 'none',
          background: `linear-gradient(to right, ${vignetteColor} 0%, ${vignetteColor} 25%, transparent 100%)`,
          zIndex: 2,
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: 'clamp(60px, 8vw, 140px)',
          pointerEvents: 'none',
          background: `linear-gradient(to left, ${vignetteColor} 0%, ${vignetteColor} 25%, transparent 100%)`,
          zIndex: 2,
        }}
      />

      {/* Screen-reader-accessible ItemList with microdata so AI crawlers
          and SEO bots get a clean, semantic listing of every trust signal —
          even though the visible band is a decorative marquee. */}
      <ul
        className="sr-only"
        itemScope
        itemType="https://schema.org/ItemList"
      >
        <meta itemProp="numberOfItems" content={String(items.length)} />
        {items.map((item, i) => (
          <li
            key={item}
            itemScope
            itemProp="itemListElement"
            itemType="https://schema.org/ListItem"
          >
            <meta itemProp="position" content={String(i + 1)} />
            <span itemProp="name">{item}</span>
          </li>
        ))}
      </ul>

      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
