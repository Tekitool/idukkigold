'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// ── Stat counter hook ─────────────────────────────────────────────────────
function useCountUp(target: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!trigger) return
    if (target === 0) { setCount(0); return }

    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [trigger, target, duration])

  return count
}

// ── Stats data ────────────────────────────────────────────────────────────
/* Verified facts only (pack label / product record) — see content/products.ts */
const stats = [
  { value: 9,   suffix: '',   label: 'Natural Ingredients' },
  { value: 0,   suffix: ' g', label: 'Added Sugar' },
  { value: 0,   suffix: '',   label: 'Made in India', isText: true, display: 'Kerala' },
  { value: 1,   suffix: 'st', label: "UAE's First" },
]

// ── Idukki parallax band — full-bleed hero for the section heading ────────
/* Edge-to-edge landscape that drifts slower than the page (translateY driven
   by scroll progress) behind the section title — transform-only, so no layout
   work per frame. Falls back to a static image for prefers-reduced-motion. */
function IdukkiParallaxBand() {
  const bandRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  })
  /* Media is 136% of band height (±18% bleed); ±9% travel stays inside it. */
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])

  return (
    <div ref={bandRef} className="story-band">
      <motion.div
        className="story-band-media"
        style={reduceMotion ? undefined : { y }}
        aria-hidden="true"
      >
        <Image
          src="/images/elements/idukki01.webp"
          alt=""
          fill
          sizes="100vw"
          className="story-band-img"
        />
      </motion.div>

      {/* Readability scrim — darker at the edges, vignette behind the title */}
      <div className="story-band-scrim" aria-hidden="true" />

      <motion.div
        className="story-band-content"
        variants={fadeUp(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        <h2 id="story-heading" className="story-h2 story-h2--onphoto">
          From Idukki&apos;s Highlands to Your Kitchen
        </h2>
        <p className="story-sub story-sub--onphoto">
          The taste of Kerala, made for the world.
        </p>
      </motion.div>

      <p className="story-band-caption">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        The highlands of Idukki, Kerala
      </p>
    </div>
  )
}

// ── Fade-up animation variant ─────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
})

// ── Stat item ─────────────────────────────────────────────────────────────
function StatItem({
  value,
  suffix,
  label,
  isText,
  display,
  trigger,
  delay,
}: {
  value: number
  suffix: string
  label: string
  isText?: boolean
  display?: string
  trigger: boolean
  delay: number
}) {
  const count = useCountUp(value, 1200, trigger)

  return (
    <motion.div
      variants={fadeUp(delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        flex: '1 1 120px',
        minWidth: '100px',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-erode), Georgia, serif',
          fontSize: 'clamp(26px, 3vw, 36px)',
          fontWeight: 600,
          color: 'var(--brand-gold)',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        {isText ? display : `${count}${suffix}`}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-dm-sans), sans-serif',
          fontSize: '11px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontWeight: 500,
          color: 'var(--text-muted)',
          textAlign: 'center',
          lineHeight: 1.4,
        }}
      >
        {label}
      </div>
    </motion.div>
  )
}

// ── Journey map — 3D diorama photo (Kerala → UAE) ─────────────────────────
function StoryMapPhoto() {
  return (
    <>
      <style>{`
        .story-map-photo {
          position: relative;
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
        }

        /* warm ambient glow so the tile floats on the cream canvas */
        .story-map-photo::before {
          content: '';
          position: absolute;
          inset: -10% 0;
          background:
            radial-gradient(ellipse 62% 58% at 62% 36%, rgba(212, 168, 83, 0.4) 0%, transparent 70%),
            radial-gradient(ellipse 55% 50% at 30% 75%, rgba(31, 93, 73, 0.22) 0%, transparent 72%);
          filter: blur(36px);
          z-index: 0;
          pointer-events: none;
        }

        .story-map-frame {
          position: relative;
          z-index: 1;
          aspect-ratio: 1;
          border-radius: clamp(18px, 2.4vw, 28px);
          overflow: hidden;
          box-shadow:
            0 32px 64px -28px rgba(74, 44, 26, 0.5),
            0 12px 28px -12px rgba(74, 44, 26, 0.28);
          transition: transform 500ms var(--ease-smooth), box-shadow 500ms var(--ease-smooth);
        }

        /* glass edge highlight over the photo */
        .story-map-frame::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.35);
          pointer-events: none;
        }

        .story-map-photo:hover .story-map-frame {
          transform: translateY(-6px);
          box-shadow:
            0 44px 80px -30px rgba(74, 44, 26, 0.55),
            0 16px 36px -14px rgba(74, 44, 26, 0.3);
        }

        @media (prefers-reduced-motion: reduce) {
          .story-map-frame,
          .story-map-photo:hover .story-map-frame {
            transition: none;
            transform: none;
          }
        }

        /* location chips anchored to the two glowing markers in the photo */
        .story-map-chip {
          position: absolute;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 13px;
          border-radius: var(--radius-pill, 999px);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #FBF8F1;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          box-shadow: 0 6px 16px rgba(28, 16, 8, 0.35);
          white-space: nowrap;
        }

        .story-map-chip .chip-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
          flex-shrink: 0;
        }

        .story-map-chip--kerala {
          left: 4.5%;
          bottom: 13%;
          background: rgba(15, 59, 46, 0.88);
        }

        .story-map-chip--uae {
          right: 4.5%;
          top: 46%;
          background: rgba(181, 98, 42, 0.92);
        }

        @media (max-width: 640px) {
          .story-map-chip {
            font-size: 10px;
            padding: 5px 10px;
          }
        }
      `}</style>

      <div
        className="story-map-photo"
        role="img"
        aria-label="3D map showing the journey from Idukki, Kerala across the Arabian Sea to Dubai, United Arab Emirates"
      >
        <div className="story-map-frame">
          <Image
            src="/images/Kerala-UAE.webp"
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            style={{ objectFit: 'cover' }}
          />
        </div>

        <span className="story-map-chip story-map-chip--kerala" aria-hidden="true">
          <span className="chip-dot" />
          Idukki, Kerala
        </span>
        <span className="story-map-chip story-map-chip--uae" aria-hidden="true">
          <span className="chip-dot" />
          Dubai, UAE
        </span>
      </div>
    </>
  )
}

// ── Main component ─────────────────────────────────────────────────────────
export default function BrandStory() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-60px 0px' })

  return (
    <>
      <style>{`
        .story-section {
          background: var(--surface-base);
          padding: clamp(64px, 9vw, 128px) 0;
          position: relative;
          overflow: hidden;
        }

        /* Subtle texture overlay */
        .story-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 50% at 10% 20%, rgba(63,125,88,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 90% 80%, rgba(201,130,74,0.05) 0%, transparent 55%);
          pointer-events: none;
        }

        .story-inner {
          position: relative;
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 80px);
        }

        .story-header {
          text-align: center;
          margin-bottom: clamp(48px, 6vw, 80px);
        }

        .story-h2 {
          font-size: var(--type-h2);
          font-family: var(--font-erode), Georgia, serif;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin: 0 0 12px;
        }

        .story-sub {
          font-size: clamp(17px, 1.8vw, 22px);
          font-family: var(--font-playfair), Georgia, serif;
          font-style: italic;
          color: var(--brand-amber);
        }

        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 6vw, 100px);
          align-items: center;
        }

        .story-map-col {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .story-content-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .story-paragraph {
          font-size: clamp(15px, 1.2vw, 17px);
          color: var(--text-secondary);
          line-height: 1.85;
        }

        .story-paragraph strong {
          color: var(--brand-amber);
          font-weight: 600;
        }

        .story-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--brand-gold);
          text-decoration: none;
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.04em;
          transition: color 200ms ease, gap 200ms ease;
          width: fit-content;
          min-height: 44px; /* accessible touch target */
          padding-block: 10px;
        }
        .story-cta:hover {
          color: var(--brand-amber);
          gap: 14px;
        }

        .story-stats {
          display: flex;
          align-items: flex-start;
          gap: clamp(16px, 3vw, 32px);
          margin-top: clamp(48px, 6vw, 80px);
          padding-top: clamp(40px, 5vw, 64px);
          border-top: 1px solid var(--c-border-warm);
          flex-wrap: wrap;
          justify-content: center;
        }

        .story-stat-divider {
          width: 1px;
          height: 56px;
          background: var(--c-border-warm);
          align-self: center;
          flex-shrink: 0;
        }

        @media (max-width: 900px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: clamp(40px, 6vw, 60px);
          }
          .story-map-col {
            order: 2;
          }
          .story-content-col {
            order: 1;
          }
        }

        @media (max-width: 600px) {
          .story-stat-divider {
            display: none;
          }
          .story-stats {
            gap: 24px;
          }
        }

        /* ── Idukki parallax band (full-bleed section hero) ────────── */
        .story-section--band {
          padding-top: 0;
        }
        .story-band {
          position: relative;
          overflow: hidden;
          width: 100%;
          min-height: clamp(400px, 56vh, 560px);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: clamp(56px, 7vw, 96px);
        }
        .story-band-media {
          position: absolute;
          top: -18%;
          bottom: -18%;
          left: 0;
          right: 0;
          will-change: transform;
        }
        .story-band-img {
          object-fit: cover;
        }
        .story-band-scrim {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse 64% 58% at 50% 52%, rgba(10, 30, 23, 0.52) 0%, transparent 78%),
            linear-gradient(180deg, rgba(10, 30, 23, 0.42) 0%, rgba(10, 30, 23, 0.18) 38%, rgba(10, 30, 23, 0.22) 62%, rgba(10, 30, 23, 0.55) 100%);
        }
        .story-band-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 920px;
          padding: clamp(72px, 11vw, 130px) 24px;
        }
        .story-h2--onphoto {
          color: var(--c-coconut-milk, #FBF8F1);
          text-shadow: 0 2px 28px rgba(10, 30, 23, 0.55);
        }
        .story-sub--onphoto {
          color: var(--c-clay-honey, #F0C472);
          text-shadow: 0 1px 14px rgba(10, 30, 23, 0.6);
        }
        .story-band-caption {
          position: absolute;
          z-index: 1;
          left: clamp(20px, 4vw, 48px);
          bottom: clamp(16px, 2.5vw, 26px);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          font-family: var(--font-recia), sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(251, 248, 241, 0.88);
        }
      `}</style>

      <section
        id="brand-story"
        className="story-section story-section--band"
        aria-labelledby="story-heading"
      >
        {/* ── Full-bleed parallax hero band — carries the section heading ── */}
        <IdukkiParallaxBand />

        <div className="story-inner">

          {/* ── Two-column grid ── */}
          <div className="story-grid">

            {/* Map column */}
            <div className="story-map-col">
              <motion.div
                variants={fadeUp(0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                style={{ width: '100%' }}
              >
                <StoryMapPhoto />
              </motion.div>
            </div>

            {/* Content column */}
            <div className="story-content-col">
              <motion.p
                className="story-paragraph"
                variants={fadeUp(0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                Nestled in the mist-kissed highlands of <strong>Idukki, Kerala</strong> — India&apos;s
                spice capital — grows some of the world&apos;s finest coconuts. For generations,
                families here have perfected the art of roasting coconut with hand-picked spices.
              </motion.p>

              <motion.p
                className="story-paragraph"
                variants={fadeUp(0.32)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                ROASTICOCO captures this centuries-old tradition in a single, ready-to-use blend
                — <strong>nine spices</strong>, roasted to golden perfection, ground into a fine,
                fragrant powder.
              </motion.p>

              <motion.p
                className="story-paragraph"
                variants={fadeUp(0.44)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                Now, whether you&apos;re in <strong>Dubai, Sharjah, or Abu Dhabi</strong>, the authentic
                taste of Kerala is just one tablespoon away.
              </motion.p>

              <motion.div
                variants={fadeUp(0.56)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
              >
                <a href="#how-it-works" className="story-cta" aria-label="See how to use ROASTICOCO">
                  <span>→ See How It Works</span>
                </a>
              </motion.div>
            </div>
          </div>

          {/* ── Stats row ── */}
          <div ref={statsRef} className="story-stats" role="list" aria-label="Brand statistics">
            {stats.map((stat, i) => (
              <div key={stat.label} style={{ display: 'flex', alignItems: 'center' }} role="listitem">
                <StatItem
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  isText={stat.isText}
                  display={stat.display}
                  trigger={statsInView}
                  delay={i * 0.12}
                />
                {i < stats.length - 1 && (
                  <div className="story-stat-divider" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}
