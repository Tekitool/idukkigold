'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { WhatsAppCTA, WhatsAppIcon } from '@/components/ui/Button'
import { WHATSAPP_URL } from '@/lib/constants'

/* Company-first navigation: Home (logo) · Roasticoco · Products · Recipes ·
   About Us · Contact. Real routes — the product's deep sections live on
   /products/roasticoco. */
const NAV_LINKS = [
  { href: '/',                    label: 'Home',       labelAr: 'الرئيسية' },
  { href: '/products/roasticoco', label: 'Roasticoco', labelAr: 'روستيكوكو' },
  { href: '/products',            label: 'Products',   labelAr: 'منتجاتنا' },
  { href: '/recipes',             label: 'Recipes',    labelAr: 'الوصفات' },
  { href: '/about',               label: 'About Us',   labelAr: 'من نحن' },
  { href: '/contact',             label: 'Contact',    labelAr: 'اتصل بنا' },
] as const

/* ════════════════════════════════════════════════════════════════════════════
   Header
   - Sticky, transparent → glass after 24px scroll
   - Logo with proper left padding (never clips)
   - Centered nav, generous spacing
   - Right cluster: LangToggle + WhatsApp CTA
   - Mobile: hamburger left, logo center, icon-only WA right
   - Full-screen mobile drawer with staggered link reveal
   ════════════════════════════════════════════════════════════════════════════ */

export default function Header({ onDark = false }: { onDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Prevent body scroll while drawer open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  /* Close on ESC */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <style>{`
        .h-shell {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          transition: background 250ms ease, border-color 250ms ease, box-shadow 250ms ease;
        }
        .h-shell[data-scrolled="true"] {
          background: rgba(251, 248, 241, 0.85);
          backdrop-filter: saturate(160%) blur(18px);
          -webkit-backdrop-filter: saturate(160%) blur(18px);
          border-bottom: 1px solid var(--c-border-soft);
          box-shadow: 0 1px 0 rgba(15, 59, 46, 0.02);
        }

        /* On-dark variant (home hero): light links until the glass kicks in */
        .h-shell[data-ondark="true"][data-scrolled="false"] .h-links a,
        .h-shell[data-ondark="true"][data-scrolled="false"] .h-logo-mark {
          color: var(--c-coconut-milk);
        }
        .h-shell[data-ondark="true"][data-scrolled="false"] .h-links a::after {
          background: var(--c-coconut-milk);
        }
        .h-shell[data-ondark="true"][data-scrolled="false"] .h-links a:hover {
          color: var(--c-clay-honey);
        }
        .h-shell[data-ondark="true"][data-scrolled="false"] .h-logo-tld {
          color: var(--c-clay-honey);
        }
        .h-shell[data-ondark="true"][data-scrolled="false"] .h-burger span {
          background: var(--c-coconut-milk);
        }

        .h-nav {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 24px;
          height: 72px;
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding-inline: clamp(20px, 4vw, 48px);
          /* Keep the nav row (burger ✕, logo, CTA) above the open mobile
             drawer (z-index 49) so the menu can always be closed. */
          position: relative;
          z-index: 51;
        }

        @media (max-width: 880px) {
          .h-nav { height: 64px; grid-template-columns: auto 1fr auto; gap: 12px; }
        }

        /* ── Logo ─────────────────────────────────────────────────────
           CANONICAL WORDMARK: "IDUKKIGOLD.AE" — single line, no product
           sub-line. Locked by the owner (2026-07-12); do not reintroduce
           ROASTICOCO into the header logo. The ".AE" carries the clay
           accent (echoes the ".ae" mark on the pack logo). */
        .h-logo {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          line-height: 1;
          justify-self: start;
          min-height: 44px; /* accessible touch target for the home link */
          padding-block: 6px;
        }
        .h-logo-mark {
          font-family: var(--font-erode), Georgia, serif;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: 0.03em;
          color: var(--c-palm-deep);
          line-height: 1.1;
          white-space: nowrap; /* brand name must never wrap */
        }
        .h-logo-tld {
          color: var(--c-clay-roasted);
        }
        @media (max-width: 380px) {
          .h-logo-mark { font-size: 15px; }
        }

        @media (max-width: 880px) {
          .h-logo {
            justify-self: center;
            align-items: center;
          }
        }

        /* ── Desktop nav ──────────────────────────────────────────── */
        .h-links {
          display: flex;
          align-items: center;
          gap: clamp(20px, 2.6vw, 36px);
          list-style: none;
          margin: 0;
          padding: 0;
          justify-self: center;
        }
        .h-links a {
          font-family: var(--font-recia), sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: var(--c-palm-deep);
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: color 180ms ease;
          position: relative;
          padding: 4px 0;
        }
        .h-links a::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -2px;
          height: 1.5px;
          background: var(--c-palm-deep);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 250ms var(--ease-smooth);
        }
        .h-links a:hover { color: var(--c-palm-forest); }
        .h-links a:hover::after { transform: scaleX(1); }
        @media (max-width: 880px) {
          .h-links { display: none; }
        }

        /* ── Right cluster ────────────────────────────────────────── */
        .h-right {
          display: flex;
          align-items: center;
          gap: 12px;
          justify-self: end;
        }
        @media (max-width: 880px) {
          .h-right { gap: 8px; }
          .h-right .h-langtoggle { display: none; }
        }

        /* ── Hamburger (mobile) ──────────────────────────────────── */
        .h-burger {
          display: none;
          width: 40px; height: 40px;
          background: transparent;
          border: none;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          border-radius: 999px;
          transition: background-color 180ms ease;
          justify-self: start;
        }
        .h-burger:hover { background: rgba(15, 59, 46, 0.04); }
        .h-burger:focus-visible {
          outline: 2px solid var(--c-palm-deep);
          outline-offset: 2px;
        }
        @media (max-width: 880px) { .h-burger { display: inline-flex; } }
        .h-burger span {
          display: block;
          width: 22px;
          height: 1.6px;
          background: var(--c-palm-deep);
          transition: transform 280ms var(--ease-smooth), opacity 200ms ease;
        }
        .h-burger[data-open="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .h-burger[data-open="true"] span:nth-child(2) { opacity: 0; }
        .h-burger[data-open="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* ── Mobile drawer ───────────────────────────────────────── */
        .h-drawer {
          position: fixed;
          inset: 0;
          z-index: 49;
          background: var(--c-coconut-milk);
          padding: 80px 24px 32px;
          padding-bottom: calc(32px + env(safe-area-inset-bottom, 0px));
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 320ms var(--ease-smooth);
        }
        .h-drawer[data-open="true"] { transform: translateX(0); }

        .h-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 0;
          list-style: none;
          margin: 0;
          padding: 0;
          flex: 1;
        }
        .h-drawer-links li {
          border-bottom: 1px solid var(--c-border-soft);
        }
        .h-drawer-links a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 4px;
          font-family: var(--font-erode), Georgia, serif;
          font-size: 26px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--c-palm-deep);
          text-decoration: none;
          line-height: 1.2;
          transition: color 180ms ease;
        }
        .h-drawer-links a:hover { color: var(--c-clay-roasted); }
        .h-drawer-links a::after {
          content: '→';
          color: var(--c-clay-roasted);
          font-size: 20px;
          opacity: 0.6;
          transition: opacity 180ms ease, transform 200ms ease;
        }
        .h-drawer-links a:hover::after { opacity: 1; transform: translateX(4px); }

        .h-drawer-footer {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 24px;
          border-top: 1px solid var(--c-border-soft);
        }
      `}</style>

      <header role="banner" className="h-shell" data-scrolled={scrolled} data-ondark={onDark}>
        <nav className="h-nav" aria-label="Primary">
          {/* Mobile hamburger (column 1 on mobile only) */}
          <button
            type="button"
            className="h-burger"
            data-open={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-drawer"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>

          {/* Logo (column 1 on desktop, center on mobile) */}
          <Link href="/" aria-label="Idukki Gold — home" className="h-logo">
            <span className="h-logo-mark">
              IDUKKIGOLD<span className="h-logo-tld">.AE</span>
            </span>
          </Link>

          {/* Desktop nav links (column 2) */}
          <ul className="h-links" role="list">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>

          {/* Right cluster (column 3) */}
          <div className="h-right">
            <WhatsAppCTA size="sm" label="Order Now" />
          </div>
        </nav>

        {/* ── Mobile drawer ─────────────────────────────────────────── */}
        <div
          id="primary-drawer"
          className="h-drawer"
          data-open={menuOpen}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          aria-hidden={!menuOpen}
        >
          <ul className="h-drawer-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMenuOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="h-drawer-footer">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                background: '#25D366',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontFamily: 'var(--font-recia), sans-serif',
                fontSize: 16,
                fontWeight: 600,
                height: 56,
                borderRadius: 'var(--radius-pill)',
                width: '100%',
                boxShadow: '0 8px 24px rgba(37, 211, 102, 0.26)',
              }}
            >
              <WhatsAppIcon size={20} />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
