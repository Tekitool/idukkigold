'use client'

import React from 'react'
import { WHATSAPP_URL } from '@/lib/constants'

type Variant = 'primary' | 'ghost' | 'whatsapp' | 'order'
type Size = 'sm' | 'md' | 'lg'

interface CommonProps {
  variant?: Variant
  size?: Size
  href?: string
  target?: string
  rel?: string
  fullWidth?: boolean
  className?: string
  children: React.ReactNode
}

type ButtonProps =
  & CommonProps
  & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

const SIZE_STYLE: Record<Size, React.CSSProperties> = {
  sm: { minHeight: 38, padding: '0 18px', fontSize: 13, gap: 6 },
  md: { minHeight: 46, padding: '0 24px', fontSize: 15, gap: 8 },
  lg: { minHeight: 54, padding: '0 32px', fontSize: 16, gap: 10 },
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary:  'btn-primary',
  ghost:    'btn-ghost',
  whatsapp: '',           // styled inline below to own the brand green
  order:    'btn-primary btn-order',
}

const VARIANT_STYLE: Partial<Record<Variant, React.CSSProperties>> = {
  whatsapp: {
    background: '#25D366',
    color: '#FFFFFF',
    boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 6px 16px rgba(37,211,102,0.22)',
  },
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  fullWidth = false,
  className = '',
  children,
  ...buttonProps
}: ButtonProps) {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-recia), system-ui, sans-serif',
    fontWeight: 500,
    lineHeight: 1,
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    borderRadius: 'var(--radius-pill)',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : undefined,
    transition: 'transform 200ms var(--ease-spring), background-color 180ms ease, box-shadow 200ms ease',
    ...SIZE_STYLE[size],
    ...(VARIANT_STYLE[variant] ?? {}),
  }

  const classes = `${VARIANT_CLASS[variant]} ${className}`.trim()

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        style={style}
        aria-label={buttonProps['aria-label']}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={classes} style={style} {...buttonProps}>
      {children}
    </button>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   WhatsAppCTA — convenience composition with icon + WhatsApp URL
   ────────────────────────────────────────────────────────────────────────── */

export function WhatsAppCTA({
  size = 'md',
  label = 'Order on WhatsApp',
  iconOnly = false,
  /**
   * When true, adds the `btn-whatsapp-live` class — a subtle breathing scale,
   * glassmorphic surface highlight, soft palm-tinted halo, and an amplified
   * hover state. Use on primary hero CTAs, not on header/utility buttons.
   */
  live = false,
  className = '',
  fullWidth = false,
}: {
  size?: Size
  label?: string
  iconOnly?: boolean
  live?: boolean
  className?: string
  fullWidth?: boolean
}) {
  const iconSize = size === 'lg' ? 22 : size === 'sm' ? 16 : 18
  const composedClass = [live ? 'btn-whatsapp-live' : '', className].filter(Boolean).join(' ')

  return (
    <Button
      variant="whatsapp"
      size={size}
      fullWidth={fullWidth}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? `${label} (opens WhatsApp)` : label}
      className={composedClass}
    >
      <WhatsAppIcon size={iconSize} />
      {!iconOnly && <span>{label}</span>}
    </Button>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   WhatsAppIcon — official full-colour brand mark (/public/icons/whatsapp.svg).
   Rendered as a plain <img>: tiny static asset, no optimizer round-trip.
   ────────────────────────────────────────────────────────────────────────── */

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/whatsapp.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      draggable={false}
      style={{ flexShrink: 0, display: 'block' }}
    />
  )
}
