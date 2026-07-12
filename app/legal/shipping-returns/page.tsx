import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import { CONTACT } from '@/content/company'

export const metadata: Metadata = {
  title: 'Delivery & Returns',
  description: 'Delivery coverage and returns policy for Idukki Gold UAE orders.',
  alternates: { canonical: '/legal/shipping-returns' },
}

/* NOTE: template for counsel review before launch. */
export default function ShippingReturnsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHeader eyebrow="Legal" title="Delivery & Returns" />
        <section className="bg-[var(--c-coconut-milk)] px-5 pb-24 pt-2 md:px-12">
          <div className="mx-auto flex max-w-[760px] flex-col gap-6 font-sans text-[15px] leading-[1.8] text-[var(--c-text-body)]">
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Delivery</h2>
              <p>
                We deliver <strong>free across all seven UAE emirates</strong> — Dubai, Abu Dhabi, Sharjah,
                Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain. Your exact delivery window is confirmed
                on WhatsApp ({CONTACT.whatsappDisplay}) when you place your order.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Returns &amp; replacements</h2>
              <p>
                Because our products are food items, we can&apos;t accept returns of opened packs. If your
                order arrives damaged, incorrect, or not as described, message us within 48 hours of
                delivery with a photo and we&apos;ll arrange a replacement or refund — your choice.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Questions</h2>
              <p>
                WhatsApp {CONTACT.whatsappDisplay} or email {CONTACT.email} — a real person answers.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
