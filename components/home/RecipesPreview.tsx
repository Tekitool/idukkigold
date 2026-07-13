import Link from 'next/link'
import RecipeCard from '@/components/ui/RecipeCard'
import { FEATURED_RECIPES } from '@/content/recipes'

/* RecipesPreview — homepage teaser for the standalone Recipes hub. */
export default function RecipesPreview() {
  return (
    <section
      id="recipes-preview"
      aria-label="Recipes preview"
      className="bg-[var(--c-coconut-warm)] px-5 py-14 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-[1320px]">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-clay-roasted)]">
              From Our Kitchen
            </p>
            <h2 className="max-w-xl font-heading text-[26px] font-semibold leading-tight tracking-tight text-[var(--c-palm-deep)] md:text-[38px]">
              Kerala classics, made simple
            </h2>
          </div>
          <Link
            href="/recipes"
            className="inline-flex min-h-11 items-center gap-2 py-3 font-sans text-sm font-semibold text-[var(--c-palm-deep)] underline-offset-4 transition-colors hover:text-[var(--c-palm-forest)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c-palm-deep)]"
          >
            Browse all recipes <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_RECIPES.slice(0, 4).map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </div>
    </section>
  )
}
