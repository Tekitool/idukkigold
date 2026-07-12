'use client'

import { motion } from 'framer-motion'
import { BENEFITS } from '@/lib/constants'

// ── Animation variants ────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
}

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
}

// ── Benefit card ──────────────────────────────────────────────────────────
interface BenefitCardProps {
  icon: string
  title: string
  description: string
  stat: string
  statLabel: string
}

function BenefitCard({ icon, title, description, stat, statLabel }: BenefitCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      className="group flex flex-col h-full bg-white/45 backdrop-blur-2xl border border-white/70 rounded-3xl p-6 md:p-8 cursor-default outline-none transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:-translate-y-1 hover:scale-[1.01] hover:shadow-lg hover:border-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent-neon)] shadow-sm"
      tabIndex={0}
    >
      {/* Icon orb */}
      <div
        className="w-14 h-14 rounded-full bg-white/80 border border-white shadow-sm flex items-center justify-center mb-3 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] group-hover:scale-110"
        aria-hidden="true"
      >
        <span className="text-2xl leading-none flex items-center justify-center">{icon}</span>
      </div>

      {/* Stat */}
      <div
        className="font-sans text-3xl md:text-4xl font-semibold text-[var(--brand-green-900)] tracking-tight leading-none mt-2"
        aria-label={`${stat} ${statLabel}`}
      >
        {stat}
      </div>
      <p className="text-[var(--brand-green-700)] text-sm md:text-base font-medium mb-2">{statLabel}</p>

      {/* Content */}
      <h3 className="font-heading text-xl font-semibold text-[var(--brand-green-900)] tracking-tight leading-snug">
        {title}
      </h3>
      <p className="font-sans text-sm md:text-base text-[var(--brand-green-700)] leading-relaxed mt-1">
        {description}
      </p>
    </motion.article>
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      role="region"
      aria-label="Why choose ROASTICOCO"
      className="relative overflow-hidden bg-[var(--brand-base-secondary)] py-24 md:py-32 px-6 md:px-8"
    >
      {/* Subtle background radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.5) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.header
          className="text-center mb-16 max-w-2xl mx-auto"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="font-sans text-sm tracking-wide uppercase font-semibold text-[var(--brand-green-700)] mb-3">
            Why ROASTICOCO
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--brand-green-900)] tracking-tight leading-tight">
            Why home cooks choose ROASTICOCO
          </h2>
        </motion.header>

        {/* Card grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          role="list"
        >
          {BENEFITS.map((benefit, index) => (
            <div key={index} role="listitem">
              <BenefitCard
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                stat={benefit.stat}
                statLabel={benefit.statLabel}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
