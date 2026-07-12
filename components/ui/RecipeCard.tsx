import Image from 'next/image'
import Link from 'next/link'
import type { Recipe } from '@/content/recipes'

/* RecipeCard — recipe hub/preview card. Server component.
   Photos are 3:2 masters (2400×1600) in /public/images/recipes/; next/image
   serves right-sized AVIF/WebP per device. SVG placeholders bypass the
   optimizer (it rejects SVG) until real photography lands. */
export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--c-border-soft)] bg-[var(--c-coconut-white)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,59,46,0.10)]">
      <Link
        href={`/recipes/${recipe.id}`}
        className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--c-palm-deep)]"
      >
        <div className="relative aspect-[3/2] overflow-hidden bg-[var(--c-coconut-shell)]">
          <Image
            src={recipe.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized={recipe.image.endsWith('.svg')}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[var(--c-coconut-white)]/90 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--c-palm-deep)] backdrop-blur">
            {recipe.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 className="font-heading text-xl font-semibold leading-snug tracking-tight text-[var(--c-palm-deep)] transition-colors group-hover:text-[var(--c-palm-forest)]">
            {recipe.title}
          </h3>
          <p className="line-clamp-2 font-sans text-sm leading-relaxed text-[var(--c-text-warm)]">
            {recipe.description}
          </p>
          <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 font-sans text-xs font-medium text-[var(--c-text-muted)]">
            <span>⏱ {recipe.prepTime} prep · {recipe.cookTime} cook</span>
            <span>· {recipe.difficulty}</span>
            <span>· Serves {recipe.servings}</span>
          </p>
        </div>
      </Link>
    </article>
  )
}
