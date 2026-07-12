import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import Icon, { type IconName } from '@/components/ui/Icon'
import { WhatsAppCTA } from '@/components/ui/Button'
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { CONTACT, SOCIALS, COMPANY, COMMERCE, ENTITIES } from '@/content/company'
import { PRODUCTS } from '@/content/products'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Idukki Gold UAE — WhatsApp +971 50 112 4413, email info@idukkigold.ae. Order any product, ask about delivery, or talk to the team. Free delivery across the UAE.',
  alternates: { canonical: '/contact' },
}

const CHANNELS: { icon: IconName; title: string; value: string; href: string; note: string }[] = [
  {
    icon: 'message-circle',
    title: 'WhatsApp',
    value: CONTACT.whatsappDisplay,
    href: `https://wa.me/${CONTACT.whatsappNumber}`,
    note: 'Fastest — order or ask anything',
  },
  {
    icon: 'phone',
    title: 'Phone',
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    note: 'Call us during UAE business hours',
  },
  {
    icon: 'mail',
    title: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    note: 'For partnerships, retail & trade',
  },
]

/* /contact — company-level contact page. Every product is reachable
   through the company. */
export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Contact', href: '/contact' },
        ]}
      />
      <Header />
      <main id="main">
        <PageHeader
          eyebrow="Contact Idukki Gold"
          title="Talk to a real person"
          lead={`We're a small, direct team in ${COMPANY.location.city}. Message us to order any product, ask about delivery, or discuss retail and distribution — we answer quickly.`}
        />

        <section aria-label="Contact channels" className="bg-[var(--c-coconut-milk)] px-5 pb-24 pt-4 md:px-12">
          <div className="mx-auto max-w-[1100px]">
            {/* Channels */}
            <div className="grid gap-5 md:grid-cols-3">
              {CHANNELS.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex flex-col gap-3 rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--c-palm-sage)] hover:shadow-[0_18px_36px_rgba(15,59,46,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c-palm-deep)]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(123,168,138,0.4)] bg-[rgba(123,168,138,0.14)] text-[var(--c-palm-forest)]"
                  >
                    <Icon name={c.icon} size={22} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h2 className="font-heading text-lg font-semibold text-[var(--c-palm-deep)]">{c.title}</h2>
                    <p className="mt-0.5 font-sans text-base font-semibold text-[var(--c-palm-forest)] group-hover:underline">
                      {c.value}
                    </p>
                    <p className="mt-1 font-sans text-sm text-[var(--c-text-muted)]">{c.note}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Order any product through the company */}
            <div className="mt-12 rounded-3xl bg-[var(--c-palm-deep)] p-8 md:p-10">
              <h2 className="font-heading text-2xl font-bold text-[var(--c-coconut-milk)] md:text-3xl">
                Order any Idukki Gold product
              </h2>
              <p className="mt-2 max-w-xl font-sans text-[15px] leading-relaxed text-[rgba(251,248,241,0.78)]">
                {COMMERCE.deliveryDetail}
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 font-sans text-sm font-semibold text-[var(--c-coconut-milk)] transition-colors hover:bg-white/20"
                    >
                      {p.stylized} <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <WhatsAppCTA size="lg" label="Order on WhatsApp" />
              </div>
            </div>

            {/* Socials + business info */}
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-7">
                <h2 className="font-heading text-lg font-semibold text-[var(--c-palm-deep)]">Follow Idukki Gold</h2>
                <ul className="mt-2 flex flex-col font-sans text-[15px]">
                  {(
                    [
                      ['Instagram', SOCIALS.instagram],
                      ['Facebook', SOCIALS.facebook],
                      ['TikTok', SOCIALS.tiktok],
                      ['YouTube', SOCIALS.youtube],
                      ['Snapchat', SOCIALS.snapchat],
                    ] as const
                  ).map(([name, href]) => (
                    <li key={name}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-[var(--c-palm-forest)] underline-offset-2 hover:underline"
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-7">
                <h2 className="font-heading text-lg font-semibold text-[var(--c-palm-deep)]">Business information</h2>
                <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">
                  {ENTITIES.importer.role}: <strong>{ENTITIES.importer.name}</strong>, {ENTITIES.importer.location}.
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">
                  {ENTITIES.manufacturer.role}: {ENTITIES.manufacturer.name}, {ENTITIES.manufacturer.location} (FSSAI {ENTITIES.manufacturer.fssai}).
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">
                  {ENTITIES.exporter.role}: {ENTITIES.exporter.name}, {ENTITIES.exporter.location} (FSSAI {ENTITIES.exporter.fssai}).
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
