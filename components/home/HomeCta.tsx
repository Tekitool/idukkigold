import Link from 'next/link'
import { WhatsAppCTA } from '@/components/ui/Button'
import { CONTACT } from '@/content/company'

/* HomeCta — closing conversion band: order the flagship or talk to the team. */
export default function HomeCta() {
  return (
    <section
      aria-label="Order or get in touch"
      className="relative overflow-hidden bg-[var(--c-palm-deep)] px-5 py-20 md:px-12 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 0%, rgba(123,168,138,0.20), transparent 65%)',
        }}
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-clay-honey)]">
          Taste Kerala Tonight
        </p>
        <h2 className="font-heading text-[26px] font-semibold leading-tight tracking-tight text-[var(--c-coconut-milk)] md:text-[38px]">
          One message. Free delivery. Real Kerala flavour.
        </h2>
        <p className="max-w-xl font-sans text-base leading-relaxed text-[rgba(251,248,241,0.8)] md:text-lg">
          Order ROASTICOCO on WhatsApp at {CONTACT.whatsappDisplay} — we confirm your
          delivery window right away, anywhere in the UAE.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <WhatsAppCTA size="lg" label="Order on WhatsApp" />
          <Link
            href="/contact"
            className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[rgba(251,248,241,0.5)] px-7 font-sans text-[15px] font-semibold text-[var(--c-coconut-milk)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--c-coconut-milk)] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--c-coconut-milk)]"
          >
            Contact the team
          </Link>
        </div>
      </div>
    </section>
  )
}
