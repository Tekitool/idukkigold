'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { WhatsAppCTA } from '@/components/ui/Button'
import Eyebrow from '@/components/ui/Eyebrow'
import TrustRow, { type TrustItem } from '@/components/ui/TrustRow'

/* ════════════════════════════════════════════════════════════════════════════
   Hero — Premium UAE Food Brand
   ────────────────────────────────────────────────────────────────────────────
   Industry-standard structure (Aesop, Graza, Sweetgreen, Huel, Donalfarm):

   ┌──────────────────────────────┬────────────────────┐
   │ [eyebrow label]              │                    │
   │                              │   [product hero    │
   │ ROASTICOCO  (single line)    │    photography]    │
   │ ─────                        │                    │
   │ Authentic Kerala curry,      │                    │
   │ one spoon away.              │                    │
   │                              │                    │
   │ [lead paragraph]             │                    │
   │                              │                    │
   │ [trust row]                  │                    │
   │ [WhatsApp]  [Recipes →]      │                    │
   │                              │                    │
   │ [Free UAE delivery row]      │                    │
   └──────────────────────────────┴────────────────────┘

   Hero NEVER wraps the brand name across multiple lines.
   Mobile = single column, image below content.
   ════════════════════════════════════════════════════════════════════════════ */

const FADE_UP = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
})

const TRUST_BITS: readonly TrustItem[] = [
  { icon: 'truck',        label: 'Free UAE delivery' },
  { icon: 'leaf',         label: '9 natural ingredients' },
  { icon: 'shield-check', label: 'Vegetarian · zero added sugar' },
] as const

export default function Hero() {
  return (
    <>
      <style>{`
        /* ────────────────────────────────────────────────────────────
           Section shell
           ──────────────────────────────────────────────────────────── */
        .hero {
          position: relative;
          overflow: hidden;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          background:
            radial-gradient(ellipse 100% 60% at 80% 30%, rgba(123,168,138,0.10), transparent 65%),
            radial-gradient(ellipse 80% 50% at 12% 80%, rgba(201,130,74,0.06), transparent 60%),
            linear-gradient(180deg, var(--c-coconut-milk) 0%, var(--c-coconut-warm) 100%);
          /* Account for fixed header */
          padding-block: calc(96px + env(safe-area-inset-top, 0px)) clamp(48px, 8vw, 96px);
        }

        /* Container layout — 2 columns on desktop, stack on mobile */
        .hero-grid {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1320px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 64px);
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: clamp(32px, 5vw, 80px);
          align-items: center;
        }

        @media (max-width: 880px) {
          .hero { padding-block: calc(88px + env(safe-area-inset-top, 0px)) 48px; }
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            text-align: center;
          }
          .hero-content { align-items: center; }
        }

        /* ────────────────────────────────────────────────────────────
           Content column
           ──────────────────────────────────────────────────────────── */
        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* Brand name — Chela One casual display.
           Selector compounded with the h1 element + .hero qualifier so its
           specificity (0,0,2,1) reliably beats the unlayered h1 rule in
           globals.css (0,0,0,1). font-family references "Chela One" directly
           via its at-font-face declaration that next/font registers. */
        /* Brand wordmark — Signika Bold 700.
           Signika's bold has narrower letterforms than Chela One, so we bump
           the max font-size up to ~84px and tighten letter-spacing for a
           confident, modern wordmark feel that stays readable on every device. */
        .hero h1.hero-wordmark {
          font-family: var(--font-signika), system-ui, sans-serif;
          font-weight: 700;
          letter-spacing: 0.005em;
          line-height: 1;
          color: var(--c-palm-deep);
          margin: 0;
          font-size: clamp(38px, 5.5vw, 64px);
          white-space: nowrap;
        }

        @media (max-width: 420px) {
          .hero h1.hero-wordmark {
            font-size: clamp(32px, 11vw, 46px);
            letter-spacing: 0.01em;
          }
        }

        /* Display headline — the value prop */
        .hero-headline {
          font-family: var(--font-erode), Georgia, serif;
          font-weight: 500;
          font-size: clamp(22px, 2.6vw, 32px);
          line-height: 1.2;
          letter-spacing: -0.018em;
          color: var(--c-palm-forest);
          max-width: 18ch;
          margin: 0;
        }
        @media (max-width: 880px) {
          .hero-headline { max-width: 22ch; margin-inline: auto; }
        }

        .hero-headline em {
          font-style: normal;
          color: var(--c-clay-roasted);
        }

        /* Lead paragraph */
        .hero-lead {
          font-family: var(--font-recia), sans-serif;
          font-size: clamp(15px, 1.4vw, 17px);
          line-height: 1.6;
          color: var(--text-tertiary);
          max-width: 46ch;
          margin: 0;
        }
        @media (max-width: 880px) {
          .hero-lead { max-width: 42ch; margin-inline: auto; }
        }

        /* Divider rule between wordmark + headline */
        .hero-rule {
          width: 56px;
          height: 2px;
          background: var(--c-clay-roasted);
          border-radius: 2px;
          margin-block: 4px;
        }
        @media (max-width: 880px) {
          .hero-rule { margin-inline: auto; }
        }

        /* ────────────────────────────────────────────────────────────
           Meta row + CTAs
           ──────────────────────────────────────────────────────────── */
        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px 16px;
          margin-top: 8px;
        }
        @media (max-width: 880px) {
          .hero-meta { justify-content: center; }
        }

        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 12px;
        }
        @media (max-width: 880px) {
          .hero-ctas { justify-content: center; }
          .hero-ctas > * { flex: 1 1 auto; }
        }
        @media (max-width: 420px) {
          .hero-ctas > * { flex: 1 1 100%; }
        }

        /* Secondary "Explore Recipes" link button */
        .hero-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 46px;
          padding: 0 22px;
          border-radius: var(--radius-pill);
          border: 1.5px solid var(--c-palm-deep);
          color: var(--c-palm-deep);
          background: transparent;
          font-family: var(--font-recia), sans-serif;
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: background-color 180ms ease, transform 200ms var(--ease-spring);
          white-space: nowrap;
        }
        .hero-secondary:hover {
          background: rgba(15, 59, 46, 0.06);
          transform: translateY(-2px);
        }
        .hero-secondary:focus-visible {
          outline: 2px solid var(--c-palm-deep);
          outline-offset: 3px;
        }

        /* ────────────────────────────────────────────────────────────
           Trust row wrapper — actual badges rendered by <TrustRow />
           ──────────────────────────────────────────────────────────── */
        .hero-trust {
          margin-top: 22px;
          padding-top: 22px;
          border-top: 1px solid var(--c-border-soft);
        }
        @media (max-width: 880px) {
          .hero-trust .trust-row { justify-content: center; }
        }

        /* ────────────────────────────────────────────────────────────
           Product image column
           ──────────────────────────────────────────────────────────── */
        .hero-product {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 360px;
        }

        .hero-product-glow {
          position: absolute;
          inset: 8% 4%;
          background: radial-gradient(ellipse 60% 55% at 50% 55%,
                       rgba(123,168,138,0.32) 0%,
                       rgba(201,130,74,0.10) 45%,
                       transparent 75%);
          filter: blur(8px);
          pointer-events: none;
        }

        /* ────────────────────────────────────────────────────────────
           Decorative coconut leaf — top-right corner
           ────────────────────────────────────────────────────────────
           Wrapper handles positioning (pushed mostly above the hero
           top edge so only the bottom of the leaf hangs into view).
           Inner <img> owns the sway animation, pivoting from a point
           near its top so the visible bottom swings in a pendulum arc.
           ──────────────────────────────────────────────────────────── */
        .hero-leaf-wrap {
          position: absolute;
          top: 0;
          right: 0;
          width: clamp(360px, 55vw, 720px);
          height: clamp(360px, 55vw, 720px);
          z-index: 0;                 /* below .hero-grid (z:1) */
          pointer-events: none;
          /* Push ~65% of the leaf above the hero edge — only the
             bottom hangs into the visible area. Slight horizontal
             overflow to the right for an organic bleed. */
          transform: translate(6%, -62%);
          will-change: transform;
        }

        .hero-leaf {
          width: 100%;
          height: auto; /* photo frond keeps its natural aspect ratio */
          display: block;
          opacity: 0.18;
          /* Rotate from near the top so the bottom (visible portion)
             sways in a wider arc — feels like a real frond in a breeze. */
          transform-origin: 50% 8%;
          /* Continuous pendulum: 5s left-to-right, then alternate ping-pongs
             back right-to-left for another 5s with no keyframe reset, no
             intermediate stops, and no dwell at the extremes. A gentle sine
             ease keeps the motion organic without the visible slowdown that
             standard ease-in-out produces. */
          animation: heroLeafSway 5s cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;
        }

        @keyframes heroLeafSway {
          from { transform: rotate(-2.6deg); }
          to   { transform: rotate(2.6deg);  }
        }

        @media (max-width: 880px) {
          .hero-leaf-wrap {
            width: clamp(280px, 65vw, 460px);
            height: clamp(280px, 65vw, 460px);
            transform: translate(8%, -55%);
          }
          .hero-leaf { opacity: 0.14; }
        }

        @media (max-width: 480px) {
          .hero-leaf { opacity: 0.12; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-leaf { animation: none; }
        }

        .hero-product-img {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 380px;
          height: auto;
          animation: heroFloat 6s var(--ease-organic) infinite;
          filter: drop-shadow(0 30px 60px rgba(15, 59, 46, 0.18));
        }

        @keyframes heroFloat {
          0%, 100% { transform: translateY(0) rotate(-1.5deg); }
          50%      { transform: translateY(-14px) rotate(1.5deg); }
        }

        /* Floating leaf-shaped accents */
        .hero-leaf-tag {
          position: absolute;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          background: var(--c-coconut-white);
          border: 1px solid var(--c-border-soft);
          border-radius: var(--radius-pill);
          box-shadow: 0 8px 24px rgba(15, 59, 46, 0.08);
          font-family: var(--font-recia), sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: var(--c-palm-deep);
          white-space: nowrap;
        }
        .hero-leaf-tag span:first-child {
          font-family: var(--font-erode), Georgia, serif;
          font-size: 16px;
          color: var(--c-clay-roasted);
          line-height: 1;
        }
        .hero-leaf-tag-tl { top: 8%;  left: -12px;  }
        .hero-leaf-tag-br { bottom: 12%; right: -8px; }
        @media (max-width: 880px) {
          .hero-product { min-height: 300px; }
          .hero-product-img { max-width: min(70vw, 360px); }
          .hero-leaf-tag-tl { top: 4%;  left: 2%; }
          .hero-leaf-tag-br { bottom: 8%; right: 2%; }
        }
        @media (max-width: 420px) {
          .hero-leaf-tag { display: none; }
        }

        /* ────────────────────────────────────────────────────────────
           Scroll indicator
           ──────────────────────────────────────────────────────────── */
        .hero-scroll {
          position: absolute;
          bottom: calc(20px + env(safe-area-inset-bottom, 0px));
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px 12px;
        }
        @media (max-width: 880px) { .hero-scroll { display: none; } }
        .hero-scroll-text {
          font-family: var(--font-recia), sans-serif;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--text-muted);
        }
        .hero-scroll-chevron {
          animation: heroBounce 1.8s ease-in-out infinite;
        }
        @keyframes heroBounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50%      { transform: translateY(5px); opacity: 0.55; }
        }
      `}</style>

      <section className="hero" aria-label="ROASTICOCO — UAE's first premium roasted coconut powder">
        {/* Decorative coconut leaf — only the bottom edge is visible,
            slow-swaying like a real frond in a breeze. */}
        <div className="hero-leaf-wrap" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/elements/palm-frond-bright.webp"
            alt=""
            className="hero-leaf"
            width={1100}
            height={780}
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </div>

        <div className="hero-grid">
          {/* ──────────────── Content column ──────────────── */}
          <div className="hero-content">
            <motion.div variants={FADE_UP(0.05)} initial="hidden" animate="visible">
              <Eyebrow tone="clay">UAE&apos;s First Roasted Coconut Powder</Eyebrow>
            </motion.div>

            {/* H1 — visible wordmark + invisible SEO/voice-search descriptor.
                Screen readers and search crawlers read the full phrase;
                sighted users see only "ROASTICOCO". */}
            <motion.h1
              className="hero-wordmark"
              variants={FADE_UP(0.15)}
              initial="hidden"
              animate="visible"
            >
              <span aria-hidden="true">ROASTICOCO</span>
              <span className="sr-only">
                ROASTICOCO — UAE&apos;s First Premium Roasted Coconut Powder by Idukki Gold
              </span>
            </motion.h1>

            <motion.div variants={FADE_UP(0.22)} initial="hidden" animate="visible">
              <div className="hero-rule" aria-hidden="true" />
            </motion.div>

            <motion.h2
              className="hero-headline"
              variants={FADE_UP(0.3)}
              initial="hidden"
              animate="visible"
            >
              Authentic Kerala curry, <em>one spoon away.</em>
            </motion.h2>

            <motion.p
              className="hero-lead"
              variants={FADE_UP(0.4)}
              initial="hidden"
              animate="visible"
            >
              Nine hand-picked spices from Idukki&apos;s highlands, slow-roasted and
              stone-ground into one ready-to-use powder. Restaurant-quality flavour
              in under 20 minutes.
            </motion.p>

            {/* Voice-search summary — 30-word machine-readable answer.
                Hidden from sighted users (sr-only) but exposed to AI crawlers
                and referenced from the SpeakableSpecification in SchemaMarkup. */}
            <p className="hero-voice-summary sr-only">
              ROASTICOCO is the United Arab Emirates&apos; first roasted and spiced
              coconut powder. Made in Kerala, India from nine natural ingredients —
              roasted coconut, split chickpea, shallot, fennel, fenugreek, turmeric,
              dry red chili, garlic, and curry leaves. Vegetarian, with zero added
              sugar per the pack label. Add one to two tablespoons to any curry for
              authentic South Indian flavour. Free delivery across Dubai, Abu Dhabi,
              Sharjah and all UAE emirates. Order on WhatsApp at plus nine seven one
              five zero one one two four four one three.
            </p>

            <motion.div
              className="hero-ctas"
              variants={FADE_UP(0.6)}
              initial="hidden"
              animate="visible"
            >
              <WhatsAppCTA size="lg" live label="Order on WhatsApp" />
              <a href="#recipes" className="hero-secondary">
                Explore Recipes <span aria-hidden="true">→</span>
              </a>
            </motion.div>

            <div className="hero-trust" aria-label="Trust signals">
              <TrustRow items={TRUST_BITS} variant="pills" align="start" />
            </div>
          </div>

          {/* ──────────────── Product column ──────────────── */}
          <motion.div
            className="hero-product"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-product-glow" aria-hidden="true" />

            <Image
              src="/images/roasticoco-pack.png"
              alt="ROASTICOCO Premium Roasted Coconut Powder — 100 g resealable pack by Idukki Gold"
              width={727}
              height={1200}
              priority
              className="hero-product-img"
              sizes="(max-width: 880px) 70vw, 440px"
            />

            {/* Floating chip tags */}
            <motion.div
              className="hero-leaf-tag hero-leaf-tag-tl"
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>🌿</span>
              <span>Vegetarian</span>
            </motion.div>

            <motion.div
              className="hero-leaf-tag hero-leaf-tag-br"
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>✓</span>
              <span>Zero Added Sugar</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          className="hero-scroll"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          onClick={() => document.getElementById('trust-bar')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll to next section"
        >
          <span className="hero-scroll-text">Scroll</span>
          <svg
            className="hero-scroll-chevron"
            width="20" height="20" viewBox="0 0 20 20" fill="none"
            aria-hidden="true"
          >
            <path d="M5 7.5L10 12.5L15 7.5" stroke="var(--c-palm-deep)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </section>
    </>
  )
}
