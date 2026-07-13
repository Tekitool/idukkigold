import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHeader from '@/components/ui/PageHeader'
import RecipeCard from '@/components/ui/RecipeCard'
import HomeCta from '@/components/home/HomeCta'
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { RECIPES } from '@/content/recipes'

export const metadata: Metadata = {
  title: 'Kerala Recipes',
  description:
    'Authentic Kerala recipes made simple with ROASTICOCO — chicken curry, mutton curry, egg roast, vegetable istew, biryani and more. Step-by-step, home-kitchen friendly.',
  alternates: { canonical: '/recipes' },
}

/* /recipes — standalone recipe hub. Recipes are data (content/recipes.ts);
   each links to its product. */
export default function RecipesPage() {
  const categories = Array.from(new Set(RECIPES.map((r) => r.category)))

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Recipes', href: '/recipes' },
        ]}
      />
      <Header onDark />
      <main id="main">
        <PageHeader
          eyebrow="From Our Kitchen"
          title="Kerala classics, made simple"
          lead="Every recipe here is built around one spoon of ROASTICOCO doing the work of a full spice tray. Pick a dish, follow the steps, and taste Kerala tonight."
          image="/images/recipes/receip-banner.webp"
        />

        <section aria-label="All recipes" className="bg-[var(--c-coconut-milk)] px-5 pb-16 pt-4 md:px-12 md:pb-24">
          <div className="mx-auto max-w-[1320px]">
            {/* Category chips (anchor navigation, no JS) */}
            <nav aria-label="Recipe categories" className="mb-10 flex flex-wrap gap-2">
              {categories.map((c) => (
                <a
                  key={c}
                  href={`#cat-${c.toLowerCase()}`}
                  className="rounded-full border border-[var(--c-border-warm)] bg-[var(--c-coconut-white)] px-4 py-2 font-sans text-sm font-medium text-[var(--c-palm-deep)] transition-colors hover:border-[var(--c-palm-sage)] hover:bg-[var(--c-coconut-warm)]"
                >
                  {c}
                </a>
              ))}
            </nav>

            {categories.map((c) => (
              <div key={c} id={`cat-${c.toLowerCase()}`} className="mb-14 scroll-mt-28">
                <h2 className="mb-6 font-heading text-2xl font-bold tracking-tight text-[var(--c-palm-deep)]">
                  {c}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {RECIPES.filter((r) => r.category === c).map((r) => (
                    <RecipeCard key={r.id} recipe={r} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <HomeCta />
      </main>
      <Footer />
    </>
  )
}
