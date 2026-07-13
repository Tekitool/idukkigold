import Link from 'next/link'
import Parallax from '@/components/ui/Parallax'
import { ENTITIES } from '@/content/company'

/* HeritageStory — company story + quality/manufacturing band.
   Every factual line traces to the pack label or company record.
   Manufacturing partners are never named on the site (owner policy) —
   step 02 describes the units generically. */
export default function HeritageStory() {
  const steps = [
    {
      k: '01',
      title: 'Rooted in Kerala',
      body: 'Our recipes come from Kerala home kitchens — where coconut is slow-roasted and spices are blended by feel, the way generations have cooked.',
    },
    {
      k: '02',
      title: 'Made with discipline',
      body: 'Made in high-tech, high-quality manufacturing units in Kerala, India — every facility FSSAI-licensed, with the licence number printed on every pack.',
    },
    {
      k: '03',
      title: 'Exported with care',
      body: `Exported by ${ENTITIES.exporter.name}, ${ENTITIES.exporter.location}, and imported into the UAE by ${ENTITIES.importer.name}, Dubai.`,
    },
    {
      k: '04',
      title: 'Delivered to your door',
      body: 'Ordered on WhatsApp, delivered free across all seven emirates. A small team, a direct line, no middlemen.',
    },
  ]

  return (
    <section
      id="our-story"
      aria-label="Our story and quality standards"
      className="relative overflow-hidden bg-[var(--c-coconut-warm)] px-5 py-14 md:px-12 md:py-24"
    >
      {/* Faint frond in the section corner — depth without clutter */}
      <Parallax
        speed={-22}
        className="pointer-events-none absolute -right-24 -top-20 w-[380px] opacity-[0.08] max-md:w-[240px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/elements/palm-frond-bright.webp"
          alt=""
          aria-hidden="true"
          className="h-auto w-full rotate-[150deg]"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </Parallax>

      <div className="relative mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Narrative */}
        <div className="flex flex-col justify-center">
          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-clay-roasted)]">
            Our Story · Our Standards
          </p>
          <h2 className="font-heading text-[26px] font-semibold leading-tight tracking-tight text-[var(--c-palm-deep)] md:text-[38px]">
            From Kerala&apos;s kitchens to the Emirates
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-[var(--c-text-warm)] md:text-lg">
            Idukki Gold exists to do one thing well: bring the real taste of Kerala to
            the UAE without shortcuts. That means whole, natural ingredients, slow
            roasting instead of flavourings, and a label you can read and trust — from
            the ingredient list to the licence numbers printed on the pack.
          </p>
          <p className="mt-4 font-sans text-base leading-relaxed text-[var(--c-text-warm)] md:text-lg">
            We publish only what we can prove. Our nutrition panel comes straight from
            the printed label, and every claim on this site is backed by a document on
            file — that is our definition of premium.
          </p>
          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--c-palm-deep)] px-6 py-3 font-sans text-sm font-semibold text-[var(--c-palm-deep)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[rgba(15,59,46,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c-palm-deep)]"
            >
              More about the company <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Real pack artwork — the bowl of roasted powder itself. In-flow,
              so it can never overlap text at any viewport. */}
          <Parallax speed={10} className="mt-8 self-center lg:self-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/elements/roasticoco-powder01.webp"
              alt="Roasted coconut powder heaped in a wooden bowl beside a split coconut — the heart of ROASTICOCO"
              width={2400}
              height={1600}
              className="h-auto w-[300px] drop-shadow-[0_22px_36px_rgba(15,59,46,0.18)] md:w-[360px]"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </Parallax>
        </div>

        {/* Journey steps — content-start keeps cards at their natural height
            instead of stretching to fill the (taller) narrative column */}
        <ol className="grid gap-4 self-center sm:grid-cols-2 content-start" aria-label="How we work">
          {steps.map((s) => (
            <li
              key={s.k}
              className="flex flex-col gap-3 rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-7"
            >
              <span className="font-heading text-3xl font-bold text-[var(--c-clay-roasted)]" aria-hidden="true">
                {s.k}
              </span>
              <h3 className="font-heading text-lg font-semibold tracking-tight text-[var(--c-palm-deep)]">
                {s.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
