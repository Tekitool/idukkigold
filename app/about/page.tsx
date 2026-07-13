import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import BrandPillars from '@/components/home/BrandPillars'
import HomeCta from '@/components/home/HomeCta'
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { ENTITIES } from '@/content/company'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Idukki Gold UAE brings authentic Kerala food products to the Emirates — natural ingredients, honest labels, and Kerala craftsmanship. Meet the company behind ROASTICOCO.',
  alternates: { canonical: '/about' },
}

/* /about — the COMPANY page: mission, heritage, quality, manufacturing,
   values. Product deep-dives live on product pages, not here.
   Every factual statement traces to the pack label or company record. */
export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'About Us', href: '/about' },
        ]}
      />
      <Header onDark />
      <main id="main">
        <PageHeader
          eyebrow="About Idukki Gold"
          title="Honest Kerala food, made for the UAE"
          lead="Idukki Gold is a UAE food brand with one conviction: the real taste of Kerala doesn't need shortcuts, additives, or exaggeration. It needs good ingredients, patient roasting, and a label you can trust."
          image="/images/elements/idukki01.webp"
          parallax
        />

        {/* Mission + Vision */}
        <section aria-label="Mission and vision" className="bg-[var(--c-coconut-milk)] px-5 pb-14 pt-4 md:px-12 md:pb-20">
          <div className="mx-auto grid max-w-[1100px] gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-8">
              <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--c-clay-roasted)]">
                Our Mission
              </p>
              <p className="font-heading text-xl font-medium leading-relaxed text-[var(--c-palm-deep)]">
                To bring authentic, natural Kerala food products to every kitchen in the
                UAE — starting with ROASTICOCO, and growing one honest product at a time.
              </p>
            </article>
            <article className="rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-8">
              <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--c-clay-roasted)]">
                Our Promise
              </p>
              <p className="font-heading text-xl font-medium leading-relaxed text-[var(--c-palm-deep)]">
                We publish only what we can prove. Nutrition comes from the printed
                label; every claim on this site is backed by a document on file.
              </p>
            </article>
          </div>
        </section>

        {/* Heritage narrative */}
        <section aria-label="Our heritage" className="bg-[var(--c-coconut-warm)] px-5 py-14 md:px-12 md:py-20">
          <div className="mx-auto max-w-[820px]">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-clay-roasted)]">
              Our Heritage
            </p>
            <h2 className="font-heading text-[26px] font-semibold tracking-tight text-[var(--c-palm-deep)] md:text-[36px]">
              Named for Kerala&apos;s spice highlands
            </h2>
            <div className="mt-6 flex flex-col gap-5 font-sans text-base leading-[1.8] text-[var(--c-text-body)] md:text-[17px]">
              <p>
                Idukki is the heart of Kerala&apos;s spice country — highland terrain
                where coconut, pepper, and cardamom have been grown and traded for
                generations. Our name is a commitment to that standard: food made the
                Kerala way, with whole ingredients and patient technique.
              </p>
              <p>
                Our first product, ROASTICOCO, captures the step every great Kerala
                curry depends on — slow-roasting coconut and spices until they turn
                deep, nutty, and aromatic — and puts it in a single resealable pack.
                What used to take a tray of separately roasted aromatics now takes one
                spoon.
              </p>
              <p>
                We&apos;re a small, direct team. You order on WhatsApp, we deliver free
                across the Emirates, and if you have a question, the person answering
                knows the product because we live with it every day.
              </p>
            </div>
          </div>
        </section>

        {/* Manufacturing & entities — manufacturing partners are never named
            on the site (owner policy); exporter/importer as printed on pack */}
        <section aria-label="Manufacturing and quality" className="bg-[var(--c-coconut-milk)] px-5 py-14 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-clay-roasted)]">
              Manufacturing Excellence
            </p>
            <h2 className="font-heading text-[26px] font-semibold tracking-tight text-[var(--c-palm-deep)] md:text-[36px]">
              Who makes, ships, and stands behind our products
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[var(--c-text-warm)]">
              Our products are made in high-tech, high-quality manufacturing
              units in Kerala — every facility FSSAI-licensed — then exported
              and distributed by our registered partners:
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[ENTITIES.manufacturer, ENTITIES.exporter, ENTITIES.importer].map((e) => (
                <article
                  key={e.name}
                  className="rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-7"
                >
                  <p className="mb-2 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--c-clay-roasted)]">
                    {e.role}
                  </p>
                  <h3 className="font-heading text-lg font-semibold text-[var(--c-palm-deep)]">{e.name}</h3>
                  <p className="mt-1 font-sans text-sm text-[var(--c-text-warm)]">{e.location}</p>
                  {'fssai' in e && e.fssai ? (
                    <p className="mt-3 font-sans text-xs font-medium text-[var(--c-text-muted)]">
                      FSSAI Lic. No. {e.fssai}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
            <p className="mt-6 font-sans text-sm text-[var(--c-text-muted)]">
              We display certification marks only when the certificates are on file —
              never before. Questions? <Link href="/contact" className="text-[var(--c-palm-forest)] underline underline-offset-2">Ask us directly</Link>.
            </p>
          </div>
        </section>

        {/* Values */}
        <BrandPillars />

        <HomeCta />
      </main>
      <Footer />
    </>
  )
}
