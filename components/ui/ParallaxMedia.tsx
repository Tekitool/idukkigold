'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

/* ParallaxMedia — scroll-linked parallax background image.
   Fills its nearest positioned ancestor. The media bleeds ±18% vertically and
   drifts ±9% as the ancestor crosses the viewport — transform-only, so no
   layout work per frame. Renders static under prefers-reduced-motion. */
export default function ParallaxMedia({
  src,
  priority = false,
}: {
  src: string
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-x-0 -bottom-[18%] -top-[18%] will-change-transform"
        style={reduceMotion ? undefined : { y }}
      >
        <Image src={src} alt="" fill priority={priority} sizes="100vw" className="object-cover" />
      </motion.div>
    </div>
  )
}
