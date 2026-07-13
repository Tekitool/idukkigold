'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const STEPS = [
  {
    number: '01',
    title: 'Open & Measure',
    titleAr: 'افتح وقِس',
    description:
      'Add 1–2 tablespoons of ROASTICOCO per serving. For richer, more intense flavor, use a heaping spoon. Trust your senses.',
    icon: '🥥',
    visual: '/images/steps/Step-01.webp',
  },
  {
    number: '02',
    title: 'Roast for Aroma',
    titleAr: 'احمص للعطر',
    description:
      'For enhanced aroma, dry roast ROASTICOCO in your pan for 30 seconds on low heat before adding to your dish. Optional — but incredible.',
    icon: '🔥',
    visual: '/images/steps/Step-02.webp',
  },
  {
    number: '03',
    title: 'Add & Transform',
    titleAr: 'أضف وحوّل',
    description:
      'Stir into your curry during cooking or sprinkle as a finishing touch. Watch ordinary ingredients transform into an extraordinary dish.',
    icon: '✨',
    visual: '/images/steps/Step-03.webp',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      id="how-it-works"
      role="region"
      aria-label="How to use ROASTICOCO"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--c-coconut-warm)',
        padding: 'var(--space-2xl) var(--space-sm)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-md)',
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <motion.h2
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1.0, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-erode)',
              fontSize: 'var(--type-h2)',
              color: 'var(--c-palm-deep)',
              marginBottom: 'var(--space-sm)',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
            }}
          >
            Incredible Flavor. Zero Effort.
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1.0, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-recia)',
              fontSize: 'var(--type-body-lg)',
              color: 'var(--text-tertiary)',
              maxWidth: '520px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Three steps between you and the most authentic curry you&apos;ve ever tasted.
          </motion.p>
        </div>

        {/* Steps + Connector */}
        <div className="hiw-wrapper" style={{ position: 'relative' }}>
          {/* SVG Connector — desktop only */}
          <ConnectorLine isInView={isInView} />

          {/* Cards Grid */}
          <motion.div
            className="hiw-grid"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 'var(--space-md)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {STEPS.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hiw-grid {
            grid-template-columns: 1fr !important;
          }
          .hiw-connector {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}

function ConnectorLine({ isInView }: { isInView: boolean }) {
  return (
    <div
      className="hiw-connector"
      style={{
        position: 'absolute',
        top: '160px',
        left: 'calc(33.333% - 24px)',
        right: 'calc(33.333% - 24px)',
        height: '2px',
        zIndex: 0,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="2"
        viewBox="0 0 600 2"
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        <line
          x1="0"
          y1="1"
          x2="600"
          y2="1"
          stroke="var(--c-clay-roasted)"
          strokeWidth="2"
          strokeDasharray="8 6"
          strokeLinecap="round"
          opacity="0.4"
          style={{
            strokeDashoffset: isInView ? 0 : 600,
            transition: isInView
              ? 'stroke-dashoffset 1.4s cubic-bezier(0.16, 1.0, 0.30, 1) 0.4s'
              : 'none',
          }}
        />
      </svg>
    </div>
  )
}

interface Step {
  number: string
  title: string
  titleAr: string
  description: string
  icon: string
  visual: string
}

function StepCard({ step }: { step: Step }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 48 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1.0, 0.3, 1] } },
      }}
      className="step-card"
      style={{
        position: 'relative',
        background: 'var(--c-coconut-white)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-md)',
        border: '1px solid var(--c-border-soft)',
        boxShadow: 'var(--shadow-md)',
        overflow: 'hidden',
        transition:
          'transform 300ms cubic-bezier(0.16, 1.0, 0.30, 1), box-shadow 300ms ease',
        cursor: 'default',
      }}
    >
      {/* Large step number — behind content */}
      <div
        className="step-number-bg"
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-12px',
          right: '-8px',
          fontFamily: 'var(--font-erode)',
          fontSize: '88px',
          fontWeight: 700,
          color: 'var(--c-coconut-shell)',
          opacity: 0.9,
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
          transition: 'opacity 300ms ease',
          letterSpacing: '-0.04em',
        }}
      >
        {step.number}
      </div>

      {/* Visual / Icon square */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1 / 1',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          marginBottom: 'var(--space-md)',
        }}
      >
        <Image
          src={step.visual}
          alt={step.title}
          fill
          sizes="(max-width: 900px) 100vw, 33vw"
          style={{ objectFit: 'cover' }}
        />
        {/* Icon overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: 'var(--space-sm)',
            left: 'var(--space-sm)',
            fontSize: '28px',
            lineHeight: 1,
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid var(--c-border-soft)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 10px',
            boxShadow: 'var(--shadow-sm)',
          }}
          aria-hidden="true"
        >
          {step.icon}
        </div>
      </div>

      {/* Step number pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(63, 125, 88, 0.10)',
          border: '1px solid rgba(63, 125, 88, 0.25)',
          borderRadius: 'var(--radius-pill)',
          padding: '4px 12px',
          marginBottom: 'var(--space-xs)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-recia)',
            fontSize: 'var(--type-xs)',
            color: 'var(--c-palm-forest)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            fontWeight: 600,
          }}
        >
          Step {step.number}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-erode)',
          fontSize: 'clamp(20px, 2vw, 26px)',
          fontWeight: 600,
          color: 'var(--c-palm-deep)',
          letterSpacing: '-0.025em',
          lineHeight: 1.2,
          marginBottom: 'var(--space-xs)',
        }}
      >
        {step.title}
      </h3>

      {/* Arabic subtitle */}
      <p
        style={{
          fontFamily: 'var(--font-recia)',
          fontSize: 'var(--type-xs)',
          color: 'var(--c-clay-roasted)',
          letterSpacing: '0.06em',
          marginBottom: 'var(--space-sm)',
          fontStyle: 'italic',
        }}
      >
        {step.titleAr}
      </p>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-recia)',
          fontSize: 'var(--type-body)',
          color: 'var(--text-tertiary)',
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {step.description}
      </p>

      <style>{`
        .step-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }
        .step-card:hover .step-number-bg {
          opacity: 0.6;
        }
      `}</style>
    </motion.div>
  )
}
