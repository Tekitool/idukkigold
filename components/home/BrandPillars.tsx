import Icon, { type IconName } from '@/components/ui/Icon'
import { VALUES } from '@/content/company'

/* BrandPillars — "Why Idukki Gold": the company's values, quality standards,
   and manufacturing story in one editorial band. Server component. */
export default function BrandPillars() {
  return (
    <section
      id="why-idukki-gold"
      aria-label="Why Idukki Gold"
      className="bg-[var(--c-coconut-milk)] px-5 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <header className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-clay-roasted)]">
            Why Idukki Gold
          </p>
          <h2 className="font-heading text-[26px] font-semibold leading-tight tracking-tight text-[var(--c-palm-deep)] md:text-[38px]">
            A company built on honest food
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-[var(--c-text-warm)] md:text-lg">
            Every Idukki Gold product follows the same promise: natural ingredients,
            Kerala craftsmanship, and claims we can prove.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {VALUES.map((v) => (
            <article
              key={v.title}
              role="listitem"
              className="flex h-full flex-col gap-4 rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--c-palm-sage)] hover:shadow-[0_18px_36px_rgba(15,59,46,0.08)]"
            >
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(123,168,138,0.4)] bg-[rgba(123,168,138,0.14)] text-[var(--c-palm-forest)]"
                aria-hidden="true"
              >
                <Icon name={v.icon as IconName} size={22} strokeWidth={1.75} />
              </span>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-[var(--c-palm-deep)]">
                {v.title}
              </h3>
              <p className="font-sans text-[15px] leading-relaxed text-[var(--c-text-warm)]">{v.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
