import Link from 'next/link'
import ProductCard from '@/components/ui/ProductCard'
import { FEATURED_PRODUCTS } from '@/content/products'

/* FeaturedProducts — homepage product previews. Cards link to dedicated
   product pages; the homepage never carries the full product story. */
export default function FeaturedProducts() {
  return (
    <section
      id="featured-products"
      aria-label="Featured products"
      className="bg-[var(--c-coconut-milk)] px-5 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-clay-roasted)]">
              Featured Products
            </p>
            <h2 className="max-w-xl font-heading text-[26px] font-semibold leading-tight tracking-tight text-[var(--c-palm-deep)] md:text-[38px]">
              Crafted from nature, roasted for flavor
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 py-3 font-sans text-sm font-semibold text-[var(--c-palm-deep)] underline-offset-4 transition-colors hover:text-[var(--c-palm-forest)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c-palm-deep)]"
          >
            View all products <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PRODUCTS.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i === 0} />
          ))}

          {/* Range grows — honest, premium "coming soon" affordance */}
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[var(--c-border-warm)] bg-[var(--c-coconut-warm)] p-8 text-center">
            <span aria-hidden="true" className="text-3xl">🌴</span>
            <h3 className="font-heading text-xl font-semibold text-[var(--c-palm-deep)]">
              More from Kerala, coming soon
            </h3>
            <p className="max-w-[26ch] font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">
              The Idukki Gold range is growing. Follow us to be first to know.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
