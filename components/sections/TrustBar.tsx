'use client'

import MarqueeBar from '@/components/ui/MarqueeBar'

/* Verifiable trust signals only — sourced from the printed pack label
   (LABEL-01) and the company record. No certification is named without a
   document on file. */
const TRUST_ITEMS = [
  "UAE's First",
  '9 Natural Ingredients',
  'Zero Added Sugar',
  'Vegetarian — Green Dot',
  'Made in Kerala, India',
  'FSSAI-Licensed Facility',
  'Free UAE Delivery',
  'Resealable 100 g Pack',
] as const

/* Small shield-check separator dot, inline so it can stay decorative. */
function ShieldSeparator() {
  return (
    <span
      style={{
        display: 'inline-flex',
        flexShrink: 0,
        width: 32,
        height: 32,
        marginInline: 'clamp(32px, 6vw, 80px)',
        borderRadius: '50%',
        background: 'rgba(226,168,103,0.12)',
        border: '1px solid rgba(226,168,103,0.45)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 1.5L2 4v4.5C2 11.7 4.7 14.5 8 15.5c3.3-1 6-3.8 6-7V4L8 1.5z"
          stroke="#E2A867"
          strokeWidth="1.2"
          strokeLinejoin="round"
          fill="rgba(226,168,103,0.18)"
        />
        <path
          d="M5.5 8L7 9.5L10.5 6"
          stroke="#FBE5C8"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export default function TrustBar() {
  return (
    <MarqueeBar
      id="trust-bar"
      items={TRUST_ITEMS}
      separator={<ShieldSeparator />}
      ariaLabel="Certifications and trust signals"
      // background and textColor use the defaults (palm-deep + coconut-milk)
      // vignetteColor defaults to #072018 — a touch darker than palm-deep
    />
  )
}
