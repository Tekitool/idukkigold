import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/content/products'

/* ProductCard — catalogue/preview card. Server component.
   Image → short description → key benefits → Read More (product page). */
export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const href = `/products/${product.slug}`
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] shadow-[0_1px_2px_rgba(15,59,46,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(15,59,46,0.10)]">
      {/* Image */}
      <div className="relative flex items-center justify-center bg-[var(--c-coconut-shell)] px-8 pt-10 pb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 50% 60%, rgba(123,168,138,0.22) 0%, transparent 72%)',
          }}
        />
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={727}
          height={1200}
          priority={priority}
          sizes="(max-width: 640px) 60vw, 300px"
          className="relative h-64 w-auto object-contain drop-shadow-[0_18px_32px_rgba(15,59,46,0.16)] transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-[var(--c-palm-deep)] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--c-coconut-milk)]">
          {product.positioning.startsWith("UAE's first") ? "UAE's First" : 'Flagship'}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-[var(--c-palm-deep)]">
            {product.stylized}
          </h3>
          <p className="mt-0.5 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[var(--c-clay-roasted)]">
            {product.line} · {product.netWeight}
          </p>
        </div>

        <p className="font-sans text-[15px] leading-relaxed text-[var(--c-text-warm)]">
          {product.shortDescription}
        </p>

        <ul className="mt-1 flex flex-col gap-1.5" aria-label="Key benefits">
          {product.keyBenefits.slice(0, 4).map((b) => (
            <li key={b} className="flex items-start gap-2 font-sans text-sm text-[var(--c-text-body)]">
              <span aria-hidden="true" className="mt-0.5 text-[var(--c-palm-living)]">✓</span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--c-palm-deep)] px-6 py-3 font-sans text-sm font-semibold text-[var(--c-coconut-milk)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--c-palm-forest)] hover:shadow-[0_8px_20px_rgba(15,59,46,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c-palm-deep)]"
          >
            Read More
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
