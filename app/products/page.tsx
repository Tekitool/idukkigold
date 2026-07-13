import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import ProductCard from '@/components/ui/ProductCard'
import HomeCta from '@/components/home/HomeCta'
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { PRODUCTS } from '@/content/products'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore Idukki Gold’s range of authentic Kerala food products — starting with ROASTICOCO, the roasted & spiced coconut powder. Natural ingredients, free UAE delivery.',
  alternates: { canonical: '/products' },
}

/* /products — the scalable catalogue. New products appear here automatically
   when added to content/products.ts. */
export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
        ]}
      />
      <Header />
      <main id="main">
        <PageHeader
          eyebrow="Our Products"
          title="The Idukki Gold range"
          lead="Every product follows the same promise: natural Kerala ingredients, honest labels, and flavour worth writing home about. The range is growing — this is where it starts."
        />

        <section
          aria-label="Product catalogue"
          className="bg-[var(--c-coconut-milk)] px-5 pb-16 pt-4 md:px-12 md:pb-24"
        >
          <div className="mx-auto grid max-w-[1320px] gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i === 0} />
            ))}

            <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[var(--c-border-warm)] bg-[var(--c-coconut-warm)] p-8 text-center">
              <span aria-hidden="true" className="text-3xl">🌴</span>
              <h2 className="font-heading text-xl font-semibold text-[var(--c-palm-deep)]">
                More from Kerala, coming soon
              </h2>
              <p className="max-w-[28ch] font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">
                New Idukki Gold products are in the works. Follow us on Instagram
                or WhatsApp us to hear about them first.
              </p>
            </div>
          </div>
        </section>

        <HomeCta />
      </main>
      <Footer />
    </>
  )
}
