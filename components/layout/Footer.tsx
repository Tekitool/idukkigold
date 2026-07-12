'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import Icon, { type IconName } from '@/components/ui/Icon'
import { WHATSAPP_URL, EMAIL, WHATSAPP_NUMBER, SOCIALS as OFFICIAL_SOCIALS, ENTITIES } from '@/lib/constants'

/* ════════════════════════════════════════════════════════════════════════════
   Footer — premium light-theme footer
   ────────────────────────────────────────────────────────────────────────────
   Three-band structure inspired by Apple / Huel / Graza:

     1. Feature row    — 4 trust/value cells with pastel circle icons
     2. Main grid      — Brand+Social · Discover links · Help links · Newsletter
     3. Bottom strip   — Copyright + certification trust line (dark band)

   Uses only the project's design tokens (coconut-shell / palm-deep /
   clay-roasted family). Lucide-style outline icons via the shared Icon
   component for visual consistency with the rest of the page.
   ════════════════════════════════════════════════════════════════════════════ */

interface Feature {
  icon: IconName
  title: string
  sub: string
  tone: 'palm' | 'clay' | 'mist' | 'cream'
}

const FEATURES: readonly Feature[] = [
  {
    icon: 'truck',
    title: 'Free UAE Delivery',
    sub: 'Same-day in Dubai · all emirates',
    tone: 'palm',
  },
  {
    icon: 'leaf',
    title: '9 Natural Ingredients',
    sub: 'Kerala coconut, lentils & spices',
    tone: 'mist',
  },
  {
    icon: 'shield-check',
    title: 'Honest Labels',
    sub: 'FSSAI-licensed facility · vegetarian',
    tone: 'clay',
  },
  {
    icon: 'message-circle',
    title: 'WhatsApp Support',
    sub: 'Order in 30 seconds',
    tone: 'cream',
  },
] as const

/* Company-first footer navigation — real routes across the whole site. */
const DISCOVER_LINKS = [
  { href: '/products/roasticoco', label: 'ROASTICOCO' },
  { href: '/products',            label: 'All Products' },
  { href: '/recipes',             label: 'Recipes' },
  { href: '/about',               label: 'About Idukki Gold' },
  { href: '/products/roasticoco#nutrition', label: 'Nutrition' },
  { href: '/products/roasticoco#faq',       label: 'Product FAQ' },
] as const

const HELP_LINKS = [
  { href: '/contact',                 label: 'Contact Us' },
  { href: WHATSAPP_URL,               label: 'WhatsApp Us', external: true },
  { href: `mailto:${EMAIL}`,          label: 'Email Us' },
  { href: `tel:${WHATSAPP_NUMBER}`,   label: 'Call Us' },
  { href: '/legal/shipping-returns',  label: 'Delivery & Returns' },
  { href: '/legal/terms',             label: 'Terms of Sale' },
  { href: '/legal/privacy',           label: 'Privacy' },
] as const

/* Official profiles — verified via the company links hub (linktr.ee). */
const SOCIALS: ReadonlyArray<{ icon: IconName; href: string; label: string }> = [
  { icon: 'instagram', href: OFFICIAL_SOCIALS.instagram, label: 'Instagram' },
  { icon: 'facebook',  href: OFFICIAL_SOCIALS.facebook,  label: 'Facebook' },
  { icon: 'youtube',   href: OFFICIAL_SOCIALS.youtube,   label: 'YouTube' },
] as const

/* Tone palette for the pastel circle icons in the feature row */
const TONE = {
  palm:  { bg: 'rgba(123,168,138,0.18)', border: 'rgba(123,168,138,0.45)', fg: 'var(--c-palm-forest)' },
  mist:  { bg: 'rgba(200,220,200,0.55)', border: 'rgba(123,168,138,0.40)', fg: 'var(--c-palm-deep)' },
  clay:  { bg: 'rgba(201,130,74,0.16)',  border: 'rgba(201,130,74,0.45)',  fg: 'var(--c-clay-deep)' },
  cream: { bg: 'rgba(251,229,200,0.55)', border: 'rgba(226,168,103,0.40)', fg: 'var(--c-clay-roasted)' },
} as const

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || status === 'submitting') return

    setStatus('submitting')
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      })
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <style>{`
        /* ════════════════════════════════════════════════════════════════
           Footer shell
           ════════════════════════════════════════════════════════════════ */
        .ft {
          background: var(--c-coconut-shell);
          color: var(--c-palm-deep);
          font-family: var(--font-recia), system-ui, sans-serif;
        }

        .ft-inner {
          max-width: 1320px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 48px);
        }

        /* ════════════════════════════════════════════════════════════════
           Band 1: Feature row
           ════════════════════════════════════════════════════════════════ */
        .ft-features {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(16px, 2vw, 28px);
          padding-block: clamp(36px, 5vw, 56px);
        }
        @media (max-width: 880px) {
          .ft-features { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        }
        @media (max-width: 420px) {
          .ft-features { grid-template-columns: 1fr; }
        }

        .ft-feature {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          border-radius: var(--radius-lg);
          background: rgba(255, 255, 255, 0.55);
          border: 1px solid var(--c-border-soft);
          transition: transform 220ms var(--ease-spring), box-shadow 220ms ease, border-color 200ms ease;
        }
        .ft-feature:hover {
          transform: translateY(-2px);
          border-color: var(--c-palm-sage);
          box-shadow: 0 1px 2px rgba(15,59,46,0.04), 0 10px 24px rgba(15,59,46,0.06);
        }

        .ft-feature-icon {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: var(--radius-pill);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ft-feature-text { min-width: 0; line-height: 1.3; }
        .ft-feature-title {
          font-family: var(--font-erode), Georgia, serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--c-palm-deep);
          letter-spacing: -0.01em;
          margin: 0;
          line-height: 1.25;
        }
        .ft-feature-sub {
          font-size: 12.5px;
          color: var(--c-text-muted);
          margin: 2px 0 0;
          line-height: 1.35;
        }

        /* ════════════════════════════════════════════════════════════════
           Dividers
           ════════════════════════════════════════════════════════════════ */
        .ft-divider {
          height: 1px;
          background: var(--c-border-soft);
          margin: 0;
        }

        /* ════════════════════════════════════════════════════════════════
           Band 2: Main grid
           ════════════════════════════════════════════════════════════════ */
        .ft-main {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.4fr;
          gap: clamp(32px, 4vw, 64px);
          padding-block: clamp(48px, 6vw, 72px);
        }
        @media (max-width: 1024px) {
          .ft-main { grid-template-columns: 1fr 1fr; }
          .ft-newsletter { grid-column: 1 / -1; order: 99; }
          .ft-brand      { grid-column: 1 / -1; }
        }
        @media (max-width: 560px) {
          .ft-main { grid-template-columns: 1fr; gap: 32px; }
        }

        /* Column heading */
        .ft-col-title {
          font-family: var(--font-recia), sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--c-clay-roasted);
          margin: 0 0 18px;
        }

        /* Link lists */
        .ft-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        /* padding-block gives every footer link a ≥44px touch target
           (WCAG 2.5.8 / Apple HIG) without changing the visual rhythm. */
        .ft-link {
          font-family: var(--font-recia), sans-serif;
          font-size: 14.5px;
          color: var(--c-text-warm);
          text-decoration: none;
          transition: color 180ms ease, padding-left 200ms var(--ease-smooth);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding-left: 0;
          padding-block: 11px;
          min-height: 44px;
          width: fit-content;
        }
        .ft-link::before {
          content: '';
          width: 0;
          height: 1px;
          background: var(--c-palm-deep);
          transition: width 220ms var(--ease-smooth), margin-right 200ms var(--ease-smooth);
        }
        .ft-link:hover {
          color: var(--c-palm-deep);
        }
        .ft-link:hover::before {
          width: 14px;
          margin-right: 6px;
        }

        /* ── Brand column ─────────────────────────────────────────────
           CANONICAL WORDMARK: "IDUKKIGOLD.AE" — single line (owner-locked,
           2026-07-12). No product sub-line in the brand lockup. */
        .ft-brand-mark {
          font-family: var(--font-erode), Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: var(--c-palm-deep);
          letter-spacing: 0.03em;
          line-height: 1;
          white-space: nowrap;
        }
        .ft-brand-tld {
          color: var(--c-clay-roasted);
        }
        .ft-tagline {
          margin: 18px 0 24px;
          max-width: 36ch;
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--c-text-warm);
        }

        /* Social icons */
        .ft-socials {
          display: flex;
          gap: 10px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .ft-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: var(--radius-pill);
          background: var(--c-coconut-white);
          border: 1px solid var(--c-border-soft);
          color: var(--c-palm-deep);
          transition:
            transform 220ms var(--ease-spring),
            background-color 200ms ease,
            border-color 200ms ease,
            color 200ms ease;
        }
        .ft-social:hover {
          transform: translateY(-2px);
          background: var(--c-palm-deep);
          border-color: var(--c-palm-deep);
          color: var(--c-coconut-milk);
        }

        /* ── Newsletter column ────────────────────────────────────────── */
        .ft-news-title {
          font-family: var(--font-erode), Georgia, serif;
          font-size: clamp(18px, 1.8vw, 22px);
          font-weight: 600;
          color: var(--c-palm-deep);
          letter-spacing: -0.015em;
          margin: 0 0 8px;
          line-height: 1.25;
        }
        .ft-news-sub {
          font-size: 14px;
          color: var(--c-text-warm);
          line-height: 1.6;
          margin: 0 0 16px;
          max-width: 38ch;
        }

        .ft-news-form {
          display: flex;
          gap: 8px;
          max-width: 420px;
          flex-wrap: wrap;
        }
        .ft-news-input {
          flex: 1 1 220px;
          min-width: 0;
          height: 48px;
          padding: 0 16px;
          border-radius: var(--radius-pill);
          border: 1px solid var(--c-border-warm);
          background: var(--c-coconut-white);
          font-family: var(--font-recia), sans-serif;
          font-size: 15px;
          color: var(--c-palm-deep);
          transition: border-color 180ms ease, box-shadow 180ms ease;
        }
        .ft-news-input::placeholder { color: var(--c-text-muted); }
        .ft-news-input:focus {
          outline: none;
          border-color: var(--c-palm-deep);
          box-shadow: 0 0 0 4px rgba(15,59,46,0.08);
        }

        .ft-news-btn {
          height: 48px;
          padding: 0 22px;
          border: none;
          border-radius: var(--radius-pill);
          background: var(--c-palm-deep);
          color: var(--c-coconut-milk);
          font-family: var(--font-recia), sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: transform 200ms var(--ease-spring), background-color 180ms ease, box-shadow 200ms ease;
          white-space: nowrap;
        }
        .ft-news-btn:hover {
          transform: translateY(-2px);
          background: var(--c-palm-forest);
          box-shadow: 0 8px 20px rgba(15,59,46,0.18);
        }
        .ft-news-btn:disabled { opacity: 0.6; cursor: wait; transform: none; }

        .ft-news-status {
          margin-top: 12px;
          font-size: 13px;
          color: var(--c-palm-forest);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .ft-news-status.error { color: var(--status-error); }

        /* ════════════════════════════════════════════════════════════════
           Band 3: Bottom strip (dark band)
           ════════════════════════════════════════════════════════════════ */
        .ft-bottom-band {
          background: var(--c-palm-deep);
          color: var(--c-coconut-milk);
        }
        .ft-bottom {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-block: 20px;
        }
        @media (max-width: 720px) {
          .ft-bottom { flex-direction: column; text-align: center; gap: 14px; }
        }

        .ft-copy {
          font-size: 13px;
          color: rgba(253, 246, 236, 0.78);
          line-height: 1.5;
          letter-spacing: 0.01em;
          margin: 0;
        }

        /* Payment methods row — bare SVG icons, tiny, no chip/frame. */
        .ft-payments {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .ft-payment {
          display: inline-flex;
          align-items: center;
          opacity: 0.78;
          transition: opacity 200ms ease, transform 200ms var(--ease-spring);
        }
        .ft-payment:hover {
          opacity: 1;
          transform: translateY(-1px);
        }
        .ft-payment img {
          height: 14px;
          width: auto;
          display: block;
        }
      `}</style>

      <footer role="contentinfo" className="ft" aria-label="Site footer">
        <div className="ft-inner">

          {/* ─── BAND 1: Feature row ─────────────────────────────────── */}
          <div className="ft-features" role="list" aria-label="Why shop with us">
            {FEATURES.map((f) => {
              const tone = TONE[f.tone]
              return (
                <div key={f.title} className="ft-feature" role="listitem">
                  <span
                    className="ft-feature-icon"
                    style={{
                      background: tone.bg,
                      border: `1px solid ${tone.border}`,
                      color: tone.fg,
                    }}
                  >
                    <Icon name={f.icon} size={22} strokeWidth={1.75} />
                  </span>
                  <div className="ft-feature-text">
                    <p className="ft-feature-title">{f.title}</p>
                    <p className="ft-feature-sub">{f.sub}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="ft-divider" aria-hidden="true" />

          {/* ─── BAND 2: Main grid ───────────────────────────────────── */}
          <div className="ft-main">

            {/* Col 1 — Brand */}
            <div className="ft-brand">
              <Link
                href="/"
                aria-label="ROASTICOCO by Idukki Gold — home"
                style={{ textDecoration: 'none', display: 'inline-flex', flexDirection: 'column' }}
              >
                <span className="ft-brand-mark">
                  IDUKKIGOLD<span className="ft-brand-tld">.AE</span>
                </span>
              </Link>
              <p className="ft-tagline">
                Authentic Kerala roasted coconut powder. Nine hand-picked spices,
                slow-roasted in the highlands of Idukki, delivered fresh across
                the UAE.
              </p>
              <ul className="ft-socials" aria-label="Follow us">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ft-social"
                      aria-label={s.label}
                    >
                      <Icon name={s.icon} size={16} strokeWidth={1.75} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2 — Discover */}
            <nav aria-labelledby="ft-col-discover">
              <h3 id="ft-col-discover" className="ft-col-title">Discover</h3>
              <ul className="ft-list">
                {DISCOVER_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="ft-link">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Col 3 — Help */}
            <nav aria-labelledby="ft-col-help">
              <h3 id="ft-col-help" className="ft-col-title">Help</h3>
              <ul className="ft-list">
                {HELP_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="ft-link"
                      target={'external' in l && l.external ? '_blank' : undefined}
                      rel={'external' in l && l.external ? 'noopener noreferrer' : undefined}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Col 4 — Newsletter */}
            <div className="ft-newsletter">
              <h3 className="ft-news-title">Get the Recipe Drop</h3>
              <p className="ft-news-sub">
                Weekly Kerala recipes, early access to limited drops, and the
                occasional founder note. No spam — unsubscribe in one click.
              </p>
              <form className="ft-news-form" onSubmit={handleSubscribe} noValidate>
                <label htmlFor="ft-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="ft-newsletter-email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ft-news-input"
                  autoComplete="email"
                  disabled={status === 'submitting' || status === 'success'}
                />
                <button
                  type="submit"
                  className="ft-news-btn"
                  disabled={status === 'submitting' || status === 'success'}
                  aria-label="Subscribe to newsletter"
                >
                  {status === 'success'
                    ? 'Subscribed ✓'
                    : status === 'submitting'
                      ? 'Sending…'
                      : 'Subscribe'}
                  {status === 'idle' && (
                    <Icon name="arrow-up-right" size={15} strokeWidth={2.25} />
                  )}
                </button>
              </form>
              {status === 'success' && (
                <p className="ft-news-status" role="status">
                  <Icon name="check" size={14} strokeWidth={2.5} />
                  Welcome to the ROASTICOCO family.
                </p>
              )}
              {status === 'error' && (
                <p className="ft-news-status error" role="alert">
                  Something went wrong — please try again.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ─── BAND 3: Bottom strip (dark) ───────────────────────────── */}
        <div className="ft-bottom-band">
          <div className="ft-inner">
            <div className="ft-bottom">
              <p className="ft-copy">
                Copyright © {new Date().getFullYear()} Idukki Gold. All rights reserved.
              </p>
              {/* Entity line — exactly as printed on pack (LABEL-01) */}
              <p className="ft-copy" style={{ maxWidth: 560 }}>
                {ENTITIES.manufacturer.role} {ENTITIES.manufacturer.name},{' '}
                {ENTITIES.manufacturer.location} · {ENTITIES.importer.role}{' '}
                {ENTITIES.importer.name}, {ENTITIES.importer.location}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
