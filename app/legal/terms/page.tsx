import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import { CONTACT, ENTITIES } from '@/content/company'

export const metadata: Metadata = {
  title: 'Terms of Sale',
  description: 'Terms of sale for orders placed with Idukki Gold UAE.',
  alternates: { canonical: '/legal/terms' },
}

/* NOTE: template for counsel review before launch. */
export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHeader eyebrow="Legal" title="Terms of Sale" />
        <section className="bg-[var(--c-coconut-milk)] px-5 pb-24 pt-2 md:px-12">
          <div className="mx-auto flex max-w-[760px] flex-col gap-6 font-sans text-[15px] leading-[1.8] text-[var(--c-text-body)]">
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Ordering</h2>
              <p>
                Orders are placed directly with our team on WhatsApp ({CONTACT.whatsappDisplay}), by phone,
                or by email. Prices are confirmed at the time of order, before you commit — nothing is
                charged without your confirmation.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Delivery</h2>
              <p>
                We deliver across the United Arab Emirates free of charge. Your delivery window is
                confirmed on WhatsApp when you order.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Products</h2>
              <p>
                Our products are food items. Please read the ingredient list and allergen statement on the
                pack (also published on each product page) before consuming. Store as directed on the pack.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Issues with an order</h2>
              <p>
                If anything arrives damaged or not as described, message us within 48 hours with a photo
                and we&apos;ll make it right — replacement or refund at your preference.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Who you&apos;re buying from</h2>
              <p>
                Products are imported and distributed in the UAE by {ENTITIES.importer.name},{' '}
                {ENTITIES.importer.location}, under the Idukki Gold brand.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
