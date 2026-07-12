import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import { CONTACT } from '@/content/company'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Idukki Gold UAE handles your information.',
  alternates: { canonical: '/legal/privacy' },
  robots: { index: true, follow: true },
}

/* Plain-language privacy policy reflecting what the site actually does.
   NOTE: template for counsel review before launch — flagged in the
   project roadmap. */
export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHeader eyebrow="Legal" title="Privacy Policy" lead="Plain language, because that's how we'd want it explained to us." />
        <section className="bg-[var(--c-coconut-milk)] px-5 pb-24 pt-2 md:px-12">
          <div className="prose-legal mx-auto flex max-w-[760px] flex-col gap-6 font-sans text-[15px] leading-[1.8] text-[var(--c-text-body)]">
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">What we collect</h2>
              <p>
                <strong>Newsletter:</strong> if you subscribe, we store the email address you give us and use
                it only to send you our updates. You can unsubscribe at any time.
              </p>
              <p className="mt-2">
                <strong>WhatsApp &amp; phone orders:</strong> when you contact us to order, we see the details
                you share (name, delivery address, order) and use them only to fulfil your order.
              </p>
              <p className="mt-2">
                <strong>COCO recipe assistant:</strong> messages you type into the chat are processed by
                Anthropic&apos;s Claude API to generate a reply. Don&apos;t include personal or sensitive
                information in the chat — it isn&apos;t needed for recipe suggestions.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">What we don&apos;t do</h2>
              <p>
                We don&apos;t sell your data. We don&apos;t run third-party advertising trackers on this site.
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-heading text-xl font-semibold text-[var(--c-palm-deep)]">Your choices</h2>
              <p>
                To access, correct, or delete information you&apos;ve shared with us, message us on WhatsApp at{' '}
                {CONTACT.whatsappDisplay} or email {CONTACT.email} and we&apos;ll take care of it.
              </p>
            </div>
            <p className="text-sm text-[var(--c-text-muted)]">
              This policy describes current site behaviour and will be updated if our practices change.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
