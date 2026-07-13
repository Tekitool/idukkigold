'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'

/* ════════════════════════════════════════════════════════════════════════════
   VideoHero — seamless multi-clip loop with a slow dip-to-black
   ────────────────────────────────────────────────────────────────────────────
   • Six clips play in sequence forever. Each transition is a cinematic dip:
     the outgoing clip fades to near-black WHILE STILL PLAYING (the fade
     starts ~0.7s before the clip ends), holds on black for a beat, then the
     next clip — already preloaded in the second buffer — breathes up.
   • Two stacked <video> buffers (double-buffering) so no transition ever
     waits on the network.
   • Mobile-first: svh heights (no URL-bar jump), fluid caption scale,
     Save-Data and prefers-reduced-motion users get the static poster,
     the loop pauses off-screen, broken clips are skipped.
   ════════════════════════════════════════════════════════════════════════════ */

const CLIPS = [
  '/videos/hero/roasticoco_01.mp4',
  '/videos/hero/roasticoco_02.mp4',
  '/videos/hero/roasticoco_03.mp4',
  '/videos/hero/roasticoco_04.mp4',
  '/videos/hero/roasticoco_05.mp4',
  '/videos/hero/roasticoco_06.mp4',
]

const POSTER = '/images/elements/idukki01.webp'
const FADE_MS = 700   /* dip-out / breathe-in duration */
const HOLD_MS = 180   /* rest at black between clips */
const FADE_LEAD_S = 0.72 /* start the dip this long before the clip ends */

export default function VideoHero() {
  const vidA = useRef<HTMLVideoElement>(null)
  const vidB = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const frontRef = useRef<0 | 1>(0)
  const bufClip = useRef<[number, number]>([0, 1])
  const transitioning = useRef(false)
  const errorCount = useRef(0)

  /* Which buffer is visible; null = the black hold between clips. */
  const [visibleBuf, setVisibleBuf] = useState<0 | 1 | null>(null)
  const [started, setStarted] = useState(false)
  const [canMotion, setCanMotion] = useState(true)

  const vidOf = (buf: 0 | 1) => (buf === 0 ? vidA : vidB).current

  const loadInto = useCallback((buf: 0 | 1, clipIndex: number) => {
    const v = vidOf(buf)
    if (!v) return
    bufClip.current[buf] = ((clipIndex % CLIPS.length) + CLIPS.length) % CLIPS.length
    v.src = CLIPS[bufClip.current[buf]]
    v.load()
  }, [])

  /* The dip: fade the live clip to black, hold, raise the preloaded one. */
  const dipToNext = useCallback(() => {
    if (transitioning.current) return
    transitioning.current = true

    setVisibleBuf(null) /* front fades to black over FADE_MS (still playing) */

    window.setTimeout(() => {
      const retired = frontRef.current
      const back = (retired === 0 ? 1 : 0) as 0 | 1
      const backVid = vidOf(back)
      if (backVid) {
        backVid.currentTime = 0
        backVid.play()?.catch(() => {})
      }
      frontRef.current = back
      setVisibleBuf(back) /* breathe up from black */

      window.setTimeout(() => {
        loadInto(retired, bufClip.current[back] + 1)
        transitioning.current = false
      }, FADE_MS + 60)
    }, FADE_MS + HOLD_MS)
  }, [loadInto])

  /* Begin the dip shortly BEFORE the clip ends so motion carries through. */
  const handleTimeUpdate = useCallback(
    (buf: 0 | 1) => {
      if (frontRef.current !== buf || transitioning.current) return
      const v = vidOf(buf)
      if (!v || !isFinite(v.duration) || v.duration === 0) return
      if (v.duration - v.currentTime <= FADE_LEAD_S) dipToNext()
    },
    [dipToNext]
  )

  /* Backstop for very short clips or coarse timeupdate ticks. */
  const handleEnded = useCallback(
    (buf: 0 | 1) => {
      if (frontRef.current === buf) dipToNext()
    },
    [dipToNext]
  )

  /* Broken clip: skip it; give up (poster stands) after two failed passes. */
  const handleError = useCallback(
    (buf: 0 | 1) => {
      errorCount.current += 1
      if (errorCount.current > CLIPS.length * 2) return
      if (frontRef.current === buf) dipToNext()
      else loadInto(buf, bufClip.current[buf] + 1)
    },
    [dipToNext, loadInto]
  )

  /* Init — respect reduced motion and Save-Data; else start the loop. */
  useEffect(() => {
    type NetInfo = { saveData?: boolean }
    const conn = (navigator as Navigator & { connection?: NetInfo }).connection
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) {
      setCanMotion(false)
      return
    }
    loadInto(0, 0)
    loadInto(1, 1)
    vidOf(0)
      ?.play()
      ?.then(() => {
        setStarted(true)
        setVisibleBuf(0) /* first reveal breathes up over the poster */
      })
      .catch(() => {})
  }, [loadInto])

  /* Pause while off-screen. */
  useEffect(() => {
    if (!canMotion || !sectionRef.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        const v = vidOf(frontRef.current)
        if (!v) return
        if (entry.isIntersecting) v.play()?.catch(() => {})
        else v.pause()
      },
      { threshold: 0.05 }
    )
    io.observe(sectionRef.current)
    return () => io.disconnect()
  }, [canMotion])

  const vidClass = (buf: 0 | 1) =>
    `absolute inset-0 h-full w-full object-cover transition-opacity ease-in-out ` +
    `duration-700 ${visibleBuf === buf ? 'opacity-100' : 'opacity-0'}`

  return (
    <section
      ref={sectionRef}
      aria-label="ROASTICOCO — one spoon, real Kerala"
      className="relative h-[78svh] min-h-[480px] w-full overflow-hidden bg-[#06110C] md:h-[86svh] md:min-h-[560px]"
    >
      {/* Poster — first paint + fallback for reduced-motion / Save-Data */}
      <Image
        src={POSTER}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className={`object-cover transition-opacity duration-700 ${
          started ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {canMotion ? (
        <>
          <video
            ref={vidA}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={() => handleTimeUpdate(0)}
            onEnded={() => handleEnded(0)}
            onError={() => handleError(0)}
            aria-hidden="true"
            tabIndex={-1}
            className={vidClass(0)}
          />
          <video
            ref={vidB}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={() => handleTimeUpdate(1)}
            onEnded={() => handleEnded(1)}
            onError={() => handleError(1)}
            aria-hidden="true"
            tabIndex={-1}
            className={vidClass(1)}
          />
        </>
      ) : null}

      {/* Readability scrim — quiet on top, weighted behind the captions */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,30,23,0.45) 0%, rgba(10,30,23,0.16) 32%, rgba(10,30,23,0.28) 62%, rgba(10,30,23,0.60) 100%), radial-gradient(ellipse 72% 55% at 50% 62%, rgba(10,30,23,0.36) 0%, transparent 75%)',
        }}
      />

      {/* Captions */}
      <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center px-5 text-center">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--c-clay-honey)] md:text-xs">
          ROASTICOCO
        </p>
        <p className="mt-3 max-w-4xl font-heading text-[clamp(34px,9vw,72px)] font-semibold leading-[1.06] tracking-tight text-[var(--c-coconut-milk)] [text-shadow:0_2px_28px_rgba(10,30,23,0.55)] md:mt-4">
          One Spoon. Real Kerala.
        </p>
        <p className="mt-4 max-w-2xl font-sans text-[15px] leading-relaxed text-[rgba(251,248,241,0.88)] [text-shadow:0_1px_14px_rgba(10,30,23,0.6)] md:mt-5 md:text-lg">
          Slow-roasted coconut and nine natural Kerala spices, ground into one
          golden powder — the complete curry base for your kitchen, delivered
          free across the Emirates.
        </p>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 z-[1] -translate-x-1/2 text-[rgba(251,248,241,0.75)] motion-safe:animate-bounce md:bottom-6"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </section>
  )
}
