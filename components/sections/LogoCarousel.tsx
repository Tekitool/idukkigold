'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useAnimationFrame,
  useVelocity,
  useTransform,
  useSpring,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion'
import Icon, { type IconName } from '@/components/ui/Icon'

/* ════════════════════════════════════════════════════════════════════════════
   LogoCarousel — physics-driven infinite logo carousel
   ────────────────────────────────────────────────────────────────────────────
   Architecture
   ───────────
   ONE shared motion value `x` is mutated by two sources:

     • The per-frame integrator (useAnimationFrame) — advances x by
       `velocity * dt` every animation frame when the user is NOT dragging.
       Velocity exponentially decays toward `baseVelocity` (auto-scroll speed).

     • Framer Motion's drag system — when `drag="x"` is active, Framer's
       pointer-event handlers write directly to the same motion value `x`.
       The integrator skips its work while `isDraggingRef.current === true`.

   On drag-release we inject `PanInfo.velocity.x` (px/sec from Framer's
   internal kinematic tracking) into the same velocity motion value. The
   integrator then carries the user's flick forward as momentum, with
   exponential decay back to the auto-scroll baseline — so auto-scroll and
   post-drag inertia use ONE physics model. There is no "step" or "page",
   no setInterval, no setTimeout — just continuous integration.

   Infinite loop
   ─────────────
   The items array is rendered 3× into the track. x is wrapped every frame
   to the canonical range (-2·trackWidth, 0]. Because identical content sits
   at x and at x ± trackWidth, every wrap is visually invisible. There are
   no snap points, no resets, no jumps.

   Visual flourish
   ───────────────
   • `useVelocity(x)` derives the instantaneous render-velocity of x — this
     captures BOTH auto-scroll and drag motion. It feeds a `useSpring`-
     smoothed `skewX` so the whole track tilts subtly during fast motion,
     creating a "wind" feel without breaking item identity.
   • Badges scale + lift on hover; the lift is suppressed while dragging so
     the carousel feels like one sheet under the finger.

   Performance
   ───────────
   • Pure GPU transforms (translateX + skewX). No layout, no paint.
   • Frame work is O(1) per frame.
   • State updates are limited to: itemWidth (resize), hoverPaused (mouse
     enter/leave), dragging (drag start/end). No state update per frame.
   • Frame delta is clamped to 50ms so a backgrounded tab doesn't snap the
     position when it regains focus.
   • `touch-action: pan-y` keeps the page vertically scrollable on touch.
   ════════════════════════════════════════════════════════════════════════════ */

/* ── Tuning constants — exposed as props for customization ────────────── */
const VIEWPORT_VPAD = 24
/* Default auto-scroll velocity in px/sec — 0 means "idle when not pushed".
   The stepper handles the periodic 6s shifts; the integrator only carries
   post-drag momentum, which decays back to this idle baseline. */
const DEFAULT_AUTO_VELOCITY = 0
/* Stepper: shift the track by exactly one item every `holdSeconds`,
   animating over `switchSeconds`. Set holdSeconds = 0 to disable stepping
   (e.g. for a continuously-drifting variant). */
const DEFAULT_HOLD_SECONDS = 6
const DEFAULT_SWITCH_SECONDS = 0.7
/* Exponential decay rate of post-drag velocity back to auto-scroll baseline.
   factor = exp(-rate * dt). Higher rate = faster return. */
const DEFAULT_DECAY_RATE = 2.0
/* Multiplier applied to the raw drag-release velocity from Framer.
   1.0 = use full velocity; <1 = soften an over-aggressive flick. */
const DEFAULT_VELOCITY_GAIN = 1.0
/* Skew effect — visual flourish driven by x velocity */
const SKEW_VELOCITY_RANGE = 2400
const SKEW_MAX_DEG = 1.4
/* Hover-pause cooldown so a quick hover-out doesn't snap velocity back to
   AUTO instantly — gives a small breathing window for natural feel. */
const HOVER_RESUME_MS = 220

export interface LogoBadge {
  icon: IconName
  /** Accessible label for screen readers; not visually rendered. */
  label?: string
}

export interface LogoCarouselProps {
  items?: readonly LogoBadge[]
  /** Idle baseline velocity in px/sec. Default 0 — drag momentum decays
   *  to a stop and the stepper drives forward motion. Set non-zero for a
   *  continuously-drifting variant (in which case set holdSeconds = 0). */
  autoVelocity?: number
  /** Seconds between stepped advances. Set 0 to disable stepping. */
  holdSeconds?: number
  /** Duration of each one-item step animation. */
  switchSeconds?: number
  /** How quickly post-drag velocity returns to baseline. Higher = faster. */
  decayRate?: number
  /** Multiplier on the raw drag-end velocity. */
  velocityGain?: number
  /** Section background colour. */
  bgColor?: string
  /** Pause auto-advance while pointer is over the carousel. */
  pauseOnHover?: boolean
  /** Enable click-and-drag / touch-swipe with momentum + decay. */
  draggable?: boolean
  /** Optional id for anchor links. */
  id?: string
}

/* Verifiable trust badges only — no certification names without a
   document on file (see content/products.ts claim registry). */
const DEFAULT_BADGES: readonly LogoBadge[] = [
  { icon: 'leaf',         label: '9 Natural Ingredients' },
  { icon: 'award',        label: 'Authentic Kerala Recipe' },
  { icon: 'shield-check', label: 'FSSAI-Licensed Facility' },
  { icon: 'sparkles',     label: 'Premium Quality' },
  { icon: 'badge-check',  label: 'Vegetarian — Green Dot' },
  { icon: 'star',         label: "UAE's First of Its Kind" },
  { icon: 'heart',        label: 'Made with Love' },
  { icon: 'check',        label: 'Zero Added Sugar' },
] as const

/* ── Background pattern (each icon breathes independently) ─────────────── */
const PATTERN: ReadonlyArray<{
  icon: IconName; x: string; y: string; size: number; rot: number; delay: number; dur: number
}> = [
  { icon: 'carrot',    x: '3%',  y: '18%', size: 90,  rot: -22, delay: 0,   dur: 5.5 },
  { icon: 'wheat',     x: '12%', y: '70%', size: 110, rot:  15, delay: 1.2, dur: 6.0 },
  { icon: 'apple',     x: '22%', y: '28%', size: 80,  rot: -10, delay: 0.6, dur: 5.0 },
  { icon: 'citrus',    x: '30%', y: '78%', size: 95,  rot:  18, delay: 2.1, dur: 6.5 },
  { icon: 'leaf',      x: '40%', y: '15%', size: 70,  rot:  30, delay: 1.6, dur: 5.2 },
  { icon: 'salad',     x: '48%', y: '74%', size: 100, rot: -12, delay: 0.3, dur: 5.8 },
  { icon: 'cherry',    x: '57%', y: '22%', size: 85,  rot:  22, delay: 1.9, dur: 6.2 },
  { icon: 'wheat',     x: '66%', y: '68%', size: 110, rot: -18, delay: 0.9, dur: 5.5 },
  { icon: 'chef-hat',  x: '74%', y: '20%', size: 95,  rot:  10, delay: 2.3, dur: 6.0 },
  { icon: 'drumstick', x: '83%', y: '74%', size: 90,  rot: -25, delay: 0.5, dur: 5.7 },
  { icon: 'apple',     x: '90%', y: '32%', size: 75,  rot:  20, delay: 1.4, dur: 5.3 },
  { icon: 'carrot',    x: '95%', y: '78%', size: 95,  rot: -8,  delay: 2.0, dur: 6.1 },
  { icon: 'leaf',      x: '7%',  y: '50%', size: 60,  rot:  45, delay: 0.7, dur: 5.4 },
  { icon: 'citrus',    x: '50%', y: '50%', size: 70,  rot:  0,  delay: 1.1, dur: 5.9 },
  { icon: 'cherry',    x: '88%', y: '54%', size: 65,  rot: -32, delay: 1.7, dur: 5.6 },
]

/* ── Responsive items-per-view ─────────────────────────────────────────── */
/* Binary breakpoint at 768px (standard tablet line):
     <  768px → 2 circles (mobile / small tablet portrait)
     ≥  768px → 4 circles (tablet landscape / desktop / widescreen)
   No intermediate 3-circle step — keeps the rhythm cleanly 2 ↔ 4. */
function useBadgesPerPage(): number {
  const [count, setCount] = useState<number>(2)
  useEffect(() => {
    const compute = () => {
      setCount(window.innerWidth < 768 ? 2 : 4)
    }
    compute()
    window.addEventListener('resize', compute, { passive: true })
    return () => window.removeEventListener('resize', compute)
  }, [])
  return count
}

export default function LogoCarousel({
  items = DEFAULT_BADGES,
  autoVelocity = DEFAULT_AUTO_VELOCITY,
  holdSeconds = DEFAULT_HOLD_SECONDS,
  switchSeconds = DEFAULT_SWITCH_SECONDS,
  decayRate = DEFAULT_DECAY_RATE,
  velocityGain = DEFAULT_VELOCITY_GAIN,
  bgColor = '#5DB851',
  pauseOnHover = true,
  draggable = true,
  id,
}: LogoCarouselProps) {
  const prefersReducedMotion = useReducedMotion()
  const perPage = useBadgesPerPage()
  const total = items.length

  /* Triple the items so x can drift in either direction (±trackWidth from
     the middle copy) before wrap is needed. */
  const trackItems = useMemo(
    () => [...items, ...items, ...items],
    [items]
  )

  const viewportRef = useRef<HTMLDivElement | null>(null)
  const [itemWidth, setItemWidth] = useState<number>(0)
  const trackWidth = total * itemWidth

  /* React state (sparse — only mutated on real events, never per frame) */
  const [hoverPaused, setHoverPaused] = useState<boolean>(false)
  const [draggingState, setDraggingState] = useState<boolean>(false)

  /* Refs are used inside the animation frame loop because they don't
     trigger re-renders, keeping the loop allocation-free. */
  const isDraggingRef = useRef<boolean>(false)
  const baseVelocityRef = useRef<number>(autoVelocity)
  const hoverResumeTimerRef = useRef<number | undefined>(undefined)

  /* Stepper plumbing — the 6s paged advance runs alongside the physics
     model. While a step animation is in flight we gate the integrator
     so the two don't fight for x. */
  const stepTimerRef = useRef<number | undefined>(undefined)
  const stepAnimRef = useRef<ReturnType<typeof animate> | undefined>(undefined)
  const isStepAnimatingRef = useRef<boolean>(false)

  /* Core motion values — the single source of truth for position + velocity */
  const x = useMotionValue<number>(0)
  const velocity = useMotionValue<number>(autoVelocity)

  /* useVelocity derives the instantaneous render velocity of x — captures
     BOTH auto-scroll integration AND drag-driven changes, so the visual
     skew effect responds uniformly to either source. */
  const xVelocity = useVelocity(x)

  /* Visual skew — gives a subtle "kinetic" tilt while scrolling fast.
     Mapped through a spring for organic acceleration/deceleration. */
  const rawSkew = useTransform(
    xVelocity,
    [-SKEW_VELOCITY_RANGE, 0, SKEW_VELOCITY_RANGE],
    [SKEW_MAX_DEG, 0, -SKEW_MAX_DEG],
    { clamp: true }
  )
  const skewX = useSpring(rawSkew, { stiffness: 140, damping: 22, mass: 0.7 })

  /* ── Update baseVelocity ref when relevant props/state change ────────── */
  useEffect(() => {
    if (prefersReducedMotion) {
      baseVelocityRef.current = 0
      return
    }
    baseVelocityRef.current = hoverPaused ? 0 : autoVelocity
  }, [hoverPaused, autoVelocity, prefersReducedMotion])

  /* ── Measure item slot width on mount + resize ─────────────────────── */
  useEffect(() => {
    const vp = viewportRef.current
    if (!vp) return
    const measure = () => {
      const w = vp.getBoundingClientRect().width
      setItemWidth(w / perPage)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(vp)
    return () => ro.disconnect()
  }, [perPage])

  /* ── Initialize x at the middle copy (once measurement is ready) ──── */
  const initializedRef = useRef(false)
  useEffect(() => {
    if (itemWidth === 0) return
    if (initializedRef.current) return
    x.set(-trackWidth)
    initializedRef.current = true
  }, [itemWidth, trackWidth, x])

  /* ── Frame integrator ───────────────────────────────────────────────
     Runs every animation frame via Framer's useAnimationFrame, which is
     a thin wrapper over rAF. Runs OUTSIDE React's render cycle — no
     setState, no re-render, allocations limited to local numbers. */
  useAnimationFrame((_t, deltaMs) => {
    if (itemWidth === 0 || trackWidth === 0) return
    if (isDraggingRef.current) return /* drag system controls x directly */
    if (isStepAnimatingRef.current) return /* stepper drives x via animate() */
    if (prefersReducedMotion && Math.abs(velocity.get()) < 0.5) return

    /* Clamp delta so a tab regaining focus after backgrounding doesn't
       integrate a single huge frame and teleport the carousel. */
    const dt = Math.min(deltaMs, 50) / 1000

    /* Integrate position from velocity */
    const v = velocity.get()
    let nextX = x.get() + v * dt

    /* Modulo wrap — keep x within (-2·trackWidth, 0]. Identical content
       at offsets of trackWidth makes wraps visually invisible. */
    const lower = -2 * trackWidth
    if (nextX <= lower) nextX += trackWidth
    else if (nextX > 0) nextX -= trackWidth
    x.set(nextX)

    /* Exponential decay of velocity toward baseVelocity.
       Frame-rate independent: factor = exp(-rate * dt). */
    const baseV = baseVelocityRef.current
    const factor = Math.exp(-decayRate * dt)
    velocity.set(baseV + (v - baseV) * factor)
  })

  /* ── Drag handlers ─────────────────────────────────────────────────── */
  const handleDragStart = () => {
    /* Cancel any hover-resume timer */
    if (hoverResumeTimerRef.current !== undefined) {
      window.clearTimeout(hoverResumeTimerRef.current)
      hoverResumeTimerRef.current = undefined
    }
    /* Cancel any pending or in-flight step — drag takes priority. */
    if (stepTimerRef.current !== undefined) {
      window.clearTimeout(stepTimerRef.current)
      stepTimerRef.current = undefined
    }
    stepAnimRef.current?.stop()
    isStepAnimatingRef.current = false

    isDraggingRef.current = true
    setDraggingState(true)
    /* Pause the integrator's velocity contribution; drag drives x directly. */
    velocity.set(0)
  }

  const handleDragEnd = (_e: unknown, info: PanInfo) => {
    isDraggingRef.current = false
    setDraggingState(false)
    /* Inject the kinematic velocity captured by Framer into our integrator.
       The integrator's exponential decay will carry it forward then settle
       back to baseVelocity (the auto-scroll baseline). */
    velocity.set(info.velocity.x * velocityGain)
  }

  /* ── Hover handlers (desktop) ──────────────────────────────────────── */
  const handlePointerEnter = () => {
    if (!pauseOnHover || isDraggingRef.current) return
    if (hoverResumeTimerRef.current !== undefined) {
      window.clearTimeout(hoverResumeTimerRef.current)
      hoverResumeTimerRef.current = undefined
    }
    setHoverPaused(true)
  }
  const handlePointerLeave = () => {
    if (!pauseOnHover) return
    /* Small grace period so a quick out-then-in doesn't flash speed. */
    hoverResumeTimerRef.current = window.setTimeout(() => {
      setHoverPaused(false)
      hoverResumeTimerRef.current = undefined
    }, HOVER_RESUME_MS)
  }

  /* ── Paged stepper ──────────────────────────────────────────────────
     Recursive setTimeout chain — every `holdSeconds`, animate x by one
     item-width over `switchSeconds`. Pauses cleanly during drag (via
     handleDragStart) and during hover-pause; resumes when both clear.

     The integrator is gated on `isStepAnimatingRef` so the two writers
     of x never fight. After each step we silently wrap if x has reached
     the lower boundary — duplicate items make the jump invisible. */
  useEffect(() => {
    if (holdSeconds <= 0) return
    if (itemWidth === 0 || trackWidth === 0) return
    if (prefersReducedMotion) return
    if (draggingState || hoverPaused) return

    let cancelled = false

    const scheduleNext = () => {
      stepTimerRef.current = window.setTimeout(async () => {
        if (cancelled) return
        if (isDraggingRef.current) return

        /* Kill any lingering momentum so the step starts from rest. */
        velocity.set(0)

        const target = x.get() - itemWidth
        isStepAnimatingRef.current = true
        stepAnimRef.current = animate(x, target, {
          duration: switchSeconds,
          ease: [0.16, 1, 0.3, 1],
        })

        try {
          await stepAnimRef.current
        } catch {
          isStepAnimatingRef.current = false
          return
        }
        isStepAnimatingRef.current = false
        if (cancelled) return

        /* Silent wrap into canonical range — duplicates make this invisible. */
        const current = x.get()
        if (current <= -2 * trackWidth) x.set(current + trackWidth)

        scheduleNext()
      }, holdSeconds * 1000)
    }

    scheduleNext()

    return () => {
      cancelled = true
      if (stepTimerRef.current !== undefined) {
        window.clearTimeout(stepTimerRef.current)
        stepTimerRef.current = undefined
      }
      stepAnimRef.current?.stop()
      isStepAnimatingRef.current = false
    }
  }, [
    holdSeconds,
    switchSeconds,
    itemWidth,
    trackWidth,
    prefersReducedMotion,
    draggingState,
    hoverPaused,
    x,
    velocity,
  ])

  /* Clean up timer on unmount */
  useEffect(() => {
    return () => {
      if (hoverResumeTimerRef.current !== undefined) {
        window.clearTimeout(hoverResumeTimerRef.current)
      }
    }
  }, [])

  return (
    <>
      <style>{`
        :root {
          --lc-badge: clamp(66px, 8vw, 90px);
        }

        .lc-section {
          position: relative;
          overflow: hidden;
          padding-block: clamp(44px, 6vw, 72px);
          isolation: isolate;
        }

        /* Background pattern */
        .lc-pattern {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .lc-pattern-item {
          position: absolute;
          color: rgba(255, 255, 255, 0.22);
          transform-origin: center center;
          animation-name: lcBreathe;
          animation-iteration-count: infinite;
          animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
          animation-direction: alternate;
          will-change: transform, opacity;
        }
        @keyframes lcBreathe {
          from {
            transform: rotate(var(--rot, 0deg)) scale(0.92);
            opacity: 0.55;
          }
          to {
            transform: rotate(var(--rot, 0deg)) scale(1.08);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .lc-pattern-item { animation: none !important; }
        }

        /* Carousel */
        .lc-wrap {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1280px;
          margin-inline: auto;
          padding-inline: clamp(8px, 2vw, 24px);
        }

        .lc-viewport {
          position: relative;
          width: 100%;
          height: calc(var(--lc-badge) + ${VIEWPORT_VPAD * 2}px);
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%);
                  mask-image: linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%);
          /* Touch hint: horizontal swipes captured by drag, vertical scroll passes through */
          touch-action: pan-y;
        }

        .lc-track {
          display: flex;
          align-items: center;
          height: 100%;
          width: max-content;
          will-change: transform;
          cursor: ${draggable ? 'grab' : 'default'};
          user-select: none;
          -webkit-user-select: none;
          -webkit-tap-highlight-color: transparent;
          /* Transform origin centered for the skew effect */
          transform-origin: 50% 50%;
        }
        .lc-track.is-dragging {
          cursor: grabbing;
        }

        .lc-item {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          height: 100%;
        }

        /* Badge */
        .lc-badge {
          width: var(--lc-badge);
          height: var(--lc-badge);
          border-radius: 50%;
          position: relative;
          background: var(--c-coconut-milk);
          border: 1px solid #2F6B27;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow:
            0 1px 3px rgba(0, 0, 0, 0.06),
            0 8px 18px rgba(15, 59, 46, 0.15);
          transition:
            transform 280ms var(--ease-spring),
            box-shadow 280ms ease;
          /* Stop the badge itself from triggering Framer's drag origin chain;
             clicks/drags hit the badge container, not the inner glyph. */
        }
        .lc-badge:hover {
          transform: translateY(-3px) scale(1.04);
          box-shadow:
            0 2px 6px rgba(0, 0, 0, 0.08),
            0 14px 28px rgba(15, 59, 46, 0.22);
        }
        /* Suppress individual hover effects while the user is dragging so
           the track feels like one cohesive sheet under the finger. */
        .lc-track.is-dragging .lc-badge {
          transform: none !important;
        }
        .lc-badge::before {
          content: '';
          position: absolute;
          inset: 4px;
          border-radius: 50%;
          border: 1px dashed rgba(47, 107, 39, 0.50);
        }
        .lc-badge-icon {
          color: #2F6B27;
          width: calc(var(--lc-badge) * 0.5);
          height: calc(var(--lc-badge) * 0.5);
          position: relative;
          z-index: 1;
          pointer-events: none;
        }
      `}</style>

      <section
        id={id}
        className="lc-section"
        aria-label="Quality certifications and partner badges"
        aria-roledescription="carousel"
        style={{ background: bgColor }}
      >
        {/* Breathing background pattern */}
        <div className="lc-pattern" aria-hidden="true">
          {PATTERN.map((p, i) => (
            <span
              key={i}
              className="lc-pattern-item"
              style={
                {
                  left: p.x,
                  top: p.y,
                  width: p.size,
                  height: p.size,
                  ['--rot' as string]: `${p.rot}deg`,
                  transform: `rotate(${p.rot}deg)`,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.dur}s`,
                } as React.CSSProperties
              }
            >
              <Icon name={p.icon} size={p.size} strokeWidth={1.25} color="currentColor" />
            </span>
          ))}
        </div>

        {/* Carousel */}
        <div
          className="lc-wrap"
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          <div ref={viewportRef} className="lc-viewport">
            <motion.div
              className={`lc-track${draggingState ? ' is-dragging' : ''}`}
              style={{ x, skewX }}
              drag={draggable && itemWidth > 0 ? 'x' : false}
              /* No hard bounds — the integrator wraps x every frame, giving
                 truly infinite drag in both directions. */
              dragConstraints={false}
              /* We handle momentum ourselves via the velocity motion value. */
              dragMomentum={false}
              dragElastic={0}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              {trackItems.map((badge, i) => (
                <div
                  key={i}
                  className="lc-item"
                  style={{ width: itemWidth || `${100 / perPage}%` }}
                  aria-hidden={i >= total ? true : undefined}
                >
                  <div
                    className="lc-badge"
                    role="img"
                    aria-label={badge.label ?? `Badge ${(i % total) + 1}`}
                  >
                    <Icon
                      name={badge.icon}
                      strokeWidth={1.5}
                      className="lc-badge-icon"
                      color="currentColor"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <ul className="sr-only">
          {items.map((item, i) => (
            <li key={i}>{item.label ?? `Badge ${i + 1}`}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
