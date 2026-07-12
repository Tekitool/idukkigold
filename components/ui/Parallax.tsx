'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

/* ════════════════════════════════════════════════════════════════════════════
   Parallax — subtle, performance-safe scroll depth.
   ────────────────────────────────────────────────────────────────────────────
   • transform-only (GPU compositing; zero layout shift / CLS)
   • amplitude is intentionally small — premium sites whisper, never shout
   • fully disabled for prefers-reduced-motion users
   • wrap decorative layers: parent should be overflow-hidden,
     the child aria-hidden + pointer-events-none
   Usage: <Parallax speed={40}>…</Parallax>
   speed = total px drift across the section's scroll journey (± speed/2).
   Positive drifts up as you scroll; negative drifts down (feels "behind").
   ════════════════════════════════════════════════════════════════════════════ */
export default function Parallax({
  children,
  speed = 40,
  className,
}: {
  children: ReactNode
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [speed / 2, -speed / 2])

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}
