import Image from 'next/image'
import Link from 'next/link'
import { WhatsAppCTA } from '@/components/ui/Button'
import Parallax from '@/components/ui/Parallax'
import { ROASTICOCO } from '@/content/products'

/* ════════════════════════════════════════════════════════════════════════════
   CompanyHero — the homepage opens with the COMPANY, not a product pitch.
   Deep palm-green editorial panel: white brand mark, company promise,
   flagship pack as supporting visual. Server component; CSS-only motion.
   ════════════════════════════════════════════════════════════════════════════ */
export default function CompanyHero() {
  return (
    <section
      aria-label="Idukki Gold — authentic Kerala food products for the UAE"
      className="relative flex min-h-[92dvh] items-center overflow-hidden bg-[var(--c-palm-deep)] pb-16 pt-36 md:pt-40"
    >
      {/* Ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 82% 18%, rgba(123,168,138,0.22), transparent 62%), radial-gradient(ellipse 70% 55% at 8% 92%, rgba(201,130,74,0.16), transparent 58%)',
        }}
      />
      {/* Depth layer 1 — real palm frond from the pack artwork, drifting
          slowly behind the content as you scroll (cinematic, not busy). */}
      <Parallax
        speed={-36}
        className="pointer-events-none absolute -right-20 -top-24 w-[540px] max-md:w-[320px] max-md:-right-24"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/elements/palm-frond.webp"
          alt=""
          aria-hidden="true"
          className="h-auto w-full rotate-[160deg] opacity-[0.32]"
          draggable={false}
          loading="eager"
          decoding="async"
        />
      </Parallax>
      {/* Depth layer 2 — faint second frond, lower left, slower */}
      <Parallax
        speed={-18}
        className="pointer-events-none absolute -bottom-16 -left-28 w-[420px] max-md:hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/elements/palm-frond-bright.webp"
          alt=""
          aria-hidden="true"
          className="h-auto w-full -rotate-[24deg] opacity-[0.12]"
          draggable={false}
          loading="lazy"
          decoding="async"
        />
      </Parallax>

      <div className="relative z-[1] mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-12">
        {/* ── Company content ── */}
        <div className="flex flex-col gap-6 max-md:items-center max-md:text-center">
          {/* Brand mark — enlarged per owner preference (2026-07-12):
              the logo leads the company hero. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/idukkigold-white.svg"
            alt="Idukki Gold"
            className="h-24 w-auto self-start max-md:self-center md:h-32"
            draggable={false}
          />

          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[var(--c-clay-honey)]">
            Authentic Kerala Food Products · UAE
          </p>

          <h1 className="max-w-xl font-heading text-[34px] font-semibold leading-[1.12] tracking-tight text-[var(--c-coconut-milk)] sm:text-4xl md:text-5xl lg:text-[54px]">
            The taste of Kerala,{' '}
            <em className="not-italic text-[var(--c-clay-honey)]">crafted for the UAE.</em>
          </h1>

          <p className="max-w-lg font-sans text-base leading-relaxed text-[rgba(251,248,241,0.82)] md:text-lg">
            Idukki Gold brings honest, natural Kerala food products to your kitchen —
            starting with ROASTICOCO, our slow-roasted coconut curry base. Crafted from
            nature, roasted for flavor, delivered free across the Emirates.
          </p>

          <div className="mt-2 flex flex-wrap gap-3 max-md:justify-center">
            <Link
              href="/products"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[var(--c-coconut-milk)] px-7 font-sans text-[15px] font-semibold text-[var(--c-palm-deep)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_28px_rgba(0,0,0,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--c-coconut-milk)]"
            >
              Explore Our Products <span aria-hidden="true">→</span>
            </Link>
            <WhatsAppCTA size="lg" label="Order on WhatsApp" />
          </div>

          {/* Company trust line — verifiable facts only */}
          <p className="mt-4 border-t border-white/15 pt-4 font-sans text-[13px] font-medium tracking-wide text-[rgba(251,248,241,0.65)]">
            Made in Kerala, India · FSSAI-licensed facility · Free UAE delivery · WhatsApp ordering
          </p>
        </div>

        {/* ── Flagship visual ──
            Pack reduced + pulled left toward the copy (owner preference,
            2026-07-12) so the hero reads as one composition, not two halves. */}
        <div className="relative flex items-center justify-center md:justify-start md:pl-2">
          <div
            aria-hidden="true"
            className="absolute inset-[6%]"
            style={{
              background:
                'radial-gradient(ellipse 58% 52% at 42% 58%, rgba(251,248,241,0.16) 0%, transparent 72%)',
              filter: 'blur(6px)',
            }}
          />
          <Parallax speed={34} className="relative z-[1]">
            <Image
              src={ROASTICOCO.image}
              alt={ROASTICOCO.imageAlt}
              width={727}
              height={1200}
              priority
              sizes="(max-width: 880px) 55vw, 340px"
              className="hero-float h-auto w-full max-w-[330px] drop-shadow-[0_36px_64px_rgba(0,0,0,0.4)] max-md:max-w-[230px]"
            />
            {/* Caption anchored to the pack itself, so it stays centered
                under it wherever the pack sits */}
            <p className="absolute -bottom-4 left-1/2 z-[2] -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[rgba(7,32,24,0.55)] px-4 py-2 font-sans text-xs font-semibold text-[var(--c-coconut-milk)] backdrop-blur-sm max-md:hidden">
              ROASTICOCO — our flagship product
            </p>
          </Parallax>
        </div>
      </div>
    </section>
  )
}
