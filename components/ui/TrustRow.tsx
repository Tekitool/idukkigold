'use client'

import Icon, { type IconName } from './Icon'

export interface TrustItem {
  icon: IconName
  label: string
  /**
   * Tone override for the icon chip. Defaults to palm (sage-green).
   * Use `clay` for a warmer earth accent.
   */
  tone?: 'palm' | 'clay'
}

interface TrustRowProps {
  items: readonly TrustItem[]
  /** Layout — pills (chip style) or inline (text-only with icon). */
  variant?: 'pills' | 'inline'
  /** Container alignment. */
  align?: 'start' | 'center'
  className?: string
}

const TONE_STYLE = {
  palm: {
    bg: 'rgba(123, 168, 138, 0.16)',
    border: 'rgba(123, 168, 138, 0.35)',
    iconColor: 'var(--c-palm-forest)',
    textColor: 'var(--c-palm-deep)',
  },
  clay: {
    bg: 'rgba(201, 130, 74, 0.12)',
    border: 'rgba(201, 130, 74, 0.35)',
    iconColor: 'var(--c-clay-deep)',
    textColor: 'var(--c-palm-deep)',
  },
} as const

/**
 * Elegant horizontal row of trust badges with Lucide-style icons.
 * Animation: pure CSS fade-up with per-item `animation-delay` stagger —
 * no JS / no framer-motion dependency, guaranteed to render visible.
 */
export default function TrustRow({
  items,
  variant = 'pills',
  align = 'start',
  className = '',
}: TrustRowProps) {
  return (
    <>
      <style>{`
        .trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 12px;
        }
        .trust-row[data-align="center"] { justify-content: center; }

        /* Entry animation — items fade up and become visible.
           Uses fill-mode forwards so the final state (opacity:1) is retained. */
        @keyframes trustFadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }

        @media (prefers-reduced-motion: reduce) {
          .trust-pill, .trust-inline {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }

        /* ── Pill variant ──────────────────────────────────────────── */
        .trust-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px 8px 12px;
          border-radius: var(--radius-pill);
          background: rgba(255, 255, 255, 0.55);
          border: 1px solid var(--c-border-soft);
          backdrop-filter: saturate(160%) blur(12px);
          -webkit-backdrop-filter: saturate(160%) blur(12px);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.6),
            0 1px 2px rgba(15, 59, 46, 0.04),
            0 6px 16px rgba(15, 59, 46, 0.05);
          font-family: var(--font-recia), system-ui, sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: var(--c-palm-deep);
          line-height: 1.2;
          white-space: nowrap;
          /* Start hidden, animate in via CSS keyframes. */
          opacity: 0;
          transform: translateY(8px);
          animation: trustFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition:
            transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1),
            box-shadow 220ms ease,
            border-color 200ms ease;
          cursor: default;
        }
        .trust-pill:hover {
          transform: translateY(-2px);
          border-color: var(--c-palm-sage);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.7),
            0 2px 4px rgba(15, 59, 46, 0.06),
            0 12px 24px rgba(15, 59, 46, 0.08);
        }
        .trust-pill-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          border-radius: var(--radius-pill);
        }

        /* ── Inline variant ────────────────────────────────────────── */
        .trust-inline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-recia), system-ui, sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-tertiary);
          white-space: nowrap;
          opacity: 0;
          transform: translateY(8px);
          animation: trustFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @media (max-width: 480px) {
          .trust-pill   { padding: 7px 12px 7px 10px; font-size: 12px; }
          .trust-inline { font-size: 12px; }
        }
      `}</style>

      <div className={`trust-row ${className}`.trim()} data-align={align}>
        {items.map((item, i) => {
          const tone = TONE_STYLE[item.tone ?? 'palm']
          const delay = `${100 + i * 90}ms`

          if (variant === 'inline') {
            return (
              <span
                key={item.label}
                className="trust-inline"
                style={{ animationDelay: delay }}
              >
                <Icon name={item.icon} size={16} color={tone.iconColor} strokeWidth={2} />
                {item.label}
              </span>
            )
          }

          return (
            <span
              key={item.label}
              className="trust-pill"
              style={{ color: tone.textColor, animationDelay: delay }}
            >
              <span
                className="trust-pill-icon"
                style={{ background: tone.bg, border: `1px solid ${tone.border}` }}
              >
                <Icon name={item.icon} size={13} color={tone.iconColor} strokeWidth={2.25} />
              </span>
              {item.label}
            </span>
          )
        })}
      </div>
    </>
  )
}
