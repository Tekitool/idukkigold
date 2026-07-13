import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import RecipeCard from '@/components/ui/RecipeCard'
import { WhatsAppCTA } from '@/components/ui/Button'
import { RecipeJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { RECIPES, getRecipe } from '@/content/recipes'
import { getProduct } from '@/content/products'

/* /recipes/[slug] — individual recipe page with Recipe JSON-LD.
   Statically generated for every recipe record. */

export function generateStaticParams() {
  return RECIPES.map((r) => ({ slug: r.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const recipe = getRecipe(slug)
  if (!recipe) return {}
  return {
    title: `${recipe.title} — Recipe`,
    description: recipe.description,
    alternates: { canonical: `/recipes/${recipe.id}` },
  }
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const recipe = getRecipe(slug)
  if (!recipe) notFound()

  const product = getProduct(recipe.productSlug)
  const related = RECIPES.filter((r) => r.id !== recipe.id).slice(0, 3)

  /* Mid-page band: a dedicated second photo always wins; otherwise real
     photography gets a clean, un-scrimmed showing mid-page (the hero shows it
     only as a darkened backdrop). Placeholder-only recipes get no band. */
  const hasRealPhoto = !recipe.image.endsWith('.svg')
  const bandImage = recipe.imageSecondary ?? (hasRealPhoto ? recipe.image : null)

  return (
    <>
      <RecipeJsonLd recipe={recipe} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Recipes', href: '/recipes' },
          { name: recipe.title, href: `/recipes/${recipe.id}` },
        ]}
      />
      <Header onDark={hasRealPhoto} />
      <main id="main">
        {/* Recipe header — the banner photo becomes an immersive dark hero
            background once real photography exists; placeholder recipes keep
            the cream gradient. */}
        <section
          className="relative px-5 pb-12 pt-28 md:px-12 md:pt-44"
          style={
            hasRealPhoto
              ? undefined
              : {
                  background:
                    'linear-gradient(180deg, var(--c-coconut-milk) 0%, var(--c-coconut-warm) 100%)',
                }
          }
        >
          {hasRealPhoto ? (
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
              <Image
                src={recipe.image}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              {/* Readability scrim — deep palm wash, lighter toward the dish */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(100deg, rgba(10,30,23,0.94) 0%, rgba(10,30,23,0.84) 42%, rgba(10,30,23,0.55) 72%, rgba(10,30,23,0.38) 100%)',
                }}
              />
            </div>
          ) : null}
          <div
            className={
              recipe.imageCutout
                ? 'relative mx-auto grid max-w-[1100px] items-center gap-x-12 gap-y-8 md:grid-cols-[1.05fr_0.95fr]'
                : 'relative mx-auto max-w-[900px]'
            }
          >
            <div>
            <nav
              aria-label="Breadcrumb"
              className={`mb-3 font-sans text-sm ${hasRealPhoto ? 'text-[rgba(251,248,241,0.65)]' : 'text-[var(--c-text-muted)]'}`}
            >
              <Link
                href="/recipes"
                className={`inline-flex min-h-11 items-center py-2 hover:underline ${hasRealPhoto ? 'text-[var(--c-clay-honey)]' : 'text-[var(--c-palm-forest)]'}`}
              >
                Recipes
              </Link>{' '}
              <span className="mx-1">/ {recipe.title}</span>
            </nav>
            <p
              className={`mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] ${hasRealPhoto ? 'text-[var(--c-clay-honey)]' : 'text-[var(--c-clay-roasted)]'}`}
            >
              {recipe.category} · {recipe.difficulty}
            </p>
            <h1
              className={`font-heading text-[30px] font-semibold leading-[1.12] tracking-tight md:text-[40px] ${hasRealPhoto ? 'text-[var(--c-coconut-milk)]' : 'text-[var(--c-palm-deep)]'}`}
            >
              {recipe.title}
            </h1>
            <p
              className={`mt-4 max-w-2xl font-sans text-base leading-relaxed md:text-lg ${hasRealPhoto ? 'text-[rgba(251,248,241,0.85)]' : 'text-[var(--c-text-warm)]'}`}
            >
              {recipe.description}
            </p>
            <dl
              className={`mt-6 flex flex-wrap gap-x-8 gap-y-2 font-sans text-sm ${hasRealPhoto ? 'text-[rgba(251,248,241,0.92)]' : 'text-[var(--c-text-body)]'}`}
            >
              <div><dt className="inline font-semibold">Prep: </dt><dd className="inline">{recipe.prepTime}</dd></div>
              <div><dt className="inline font-semibold">Cook: </dt><dd className="inline">{recipe.cookTime}</dd></div>
              <div><dt className="inline font-semibold">Serves: </dt><dd className="inline">{recipe.servings}</dd></div>
              <div><dt className="inline font-semibold">ROASTICOCO: </dt><dd className="inline">{recipe.roasticocoAmount}</dd></div>
            </dl>
            </div>

            {/* Floating dish cutout — transparent image straddling the section
                boundary, mirroring the homepage pack-shot language. */}
            {recipe.imageCutout ? (
              <div className="relative z-[2] flex items-center justify-center md:-mb-24">
                <div
                  aria-hidden="true"
                  className="absolute inset-[10%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse 60% 55% at 50% 58%, rgba(201,130,74,0.20) 0%, transparent 70%)',
                    filter: 'blur(10px)',
                  }}
                />
                <Image
                  src={recipe.imageCutout}
                  alt={`${recipe.title} — prepared dish`}
                  width={900}
                  height={900}
                  priority
                  sizes="(max-width: 880px) 74vw, 440px"
                  className="hero-float relative z-[1] h-auto w-full max-w-[440px] drop-shadow-[0_32px_56px_rgba(15,59,46,0.28)] max-md:max-w-[300px]"
                />
              </div>
            ) : null}
          </div>
        </section>

        {/* Body */}
        <section className="bg-[var(--c-coconut-milk)] px-5 pb-20 pt-10 md:px-12">
          <div className="mx-auto grid max-w-[900px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
            {/* Ingredients */}
            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold tracking-tight text-[var(--c-palm-deep)]">
                Ingredients
              </h2>
              <ul className="flex flex-col gap-2.5 rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] p-6">
                {recipe.ingredients.map((ing) => (
                  <li key={ing} className="flex items-start gap-2 font-sans text-[15px] leading-relaxed text-[var(--c-text-body)]">
                    <span aria-hidden="true" className="mt-0.5 text-[var(--c-palm-living)]">•</span>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div>
              <h2 className="mb-4 font-heading text-2xl font-bold tracking-tight text-[var(--c-palm-deep)]">
                Method
              </h2>
              <ol className="flex flex-col gap-4">
                {recipe.steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[var(--c-palm-deep)] font-heading text-base font-bold text-[var(--c-coconut-milk)]"
                    >
                      {i + 1}
                    </span>
                    <p className="pt-1 font-sans text-[15px] leading-relaxed text-[var(--c-text-body)]">{step}</p>
                  </li>
                ))}
              </ol>

              {/* Chef's tip */}
              <aside className="mt-8 rounded-2xl border-l-[3px] border-[var(--c-clay-roasted)] bg-[rgba(201,130,74,0.08)] p-5" aria-label="Chef's tip">
                <p className="mb-1 font-sans text-xs font-bold uppercase tracking-[0.1em] text-[var(--c-clay-deep)]">
                  Chef&apos;s tip
                </p>
                <p className="font-sans text-[15px] leading-relaxed text-[var(--c-text-body)]">{recipe.tip}</p>
              </aside>
            </div>
          </div>

          {/* Serving shot — wide cinematic band between the method and the
              product banner (only when there is a photo to show, see bandImage). */}
          {bandImage ? (
            <div className="mx-auto mt-14 max-w-[1100px]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[var(--c-coconut-shell)] shadow-[0_28px_56px_rgba(15,59,46,0.12)] md:aspect-[21/9]">
                <Image
                  src={bandImage}
                  alt={`${recipe.title} — plated and ready to serve`}
                  fill
                  sizes="(max-width: 1140px) 100vw, 1100px"
                  unoptimized={bandImage.endsWith('.svg')}
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}

          {/* Product cross-link */}
          {product ? (
            <div
              className={`relative mx-auto mt-14 flex max-w-[900px] flex-wrap items-center justify-between gap-5 rounded-3xl bg-[var(--c-palm-deep)] p-8${
                recipe.imageCutout ? ' lg:pr-52' : ''
              }`}
            >
              {/* Dish cutout leaning over the banner edge — decorative */}
              {recipe.imageCutout ? (
                <Image
                  src={recipe.imageCutout}
                  alt=""
                  aria-hidden="true"
                  width={400}
                  height={400}
                  sizes="200px"
                  className="pointer-events-none absolute -top-12 right-8 hidden w-[190px] rotate-6 drop-shadow-[0_24px_40px_rgba(0,0,0,0.35)] lg:block"
                />
              ) : null}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[var(--c-coconut-milk)]">
                  Made with {product.stylized}
                </h2>
                <p className="mt-1 max-w-md font-sans text-sm leading-relaxed text-[rgba(251,248,241,0.78)]">
                  {product.shortDescription}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex h-12 items-center rounded-full bg-[var(--c-coconut-milk)] px-6 font-sans text-sm font-semibold text-[var(--c-palm-deep)] transition-transform hover:-translate-y-0.5"
                >
                  About the product
                </Link>
                <WhatsAppCTA size="md" label="Order on WhatsApp" />
              </div>
            </div>
          ) : null}

          {/* Related recipes */}
          <div className="mx-auto mt-16 max-w-[1100px]">
            <h2 className="mb-6 font-heading text-2xl font-bold tracking-tight text-[var(--c-palm-deep)]">
              More recipes
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
