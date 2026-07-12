import Image from 'next/image'
import ParallaxMedia from '@/components/ui/ParallaxMedia'

/* PageHeader — shared premium header band for interior pages.
   Server component; accounts for the fixed site header.
   Pass `image` for the immersive dark photo variant (pair it with
   `<Header onDark />` on the page so the nav flips to light);
   add `parallax` to let the photo drift against the scroll. */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  image,
  parallax = false,
}: {
  eyebrow: string
  title: string
  lead?: string
  /** Full-bleed background photo (2400×1600). Text flips to light. */
  image?: string
  /** Scroll-linked drift for the background photo (reduced-motion safe). */
  parallax?: boolean
}) {
  const onPhoto = Boolean(image)

  return (
    <section
      className={`relative overflow-hidden px-5 pt-36 md:px-12 md:pt-44 ${
        onPhoto ? 'pb-16 md:pb-24' : 'pb-14 md:pb-20'
      }`}
      style={
        onPhoto
          ? undefined
          : {
              background:
                'radial-gradient(ellipse 90% 70% at 70% 10%, rgba(123,168,138,0.12), transparent 65%), linear-gradient(180deg, var(--c-coconut-milk) 0%, var(--c-coconut-warm) 100%)',
            }
      }
    >
      {onPhoto ? (
        <div aria-hidden="true" className="absolute inset-0">
          {parallax ? (
            <ParallaxMedia src={image!} priority />
          ) : (
            <Image
              src={image!}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          {/* Readability scrim — deep palm wash, lighter toward the right
              so the photo still breathes (same recipe as the recipe hero). */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(10,30,23,0.94) 0%, rgba(10,30,23,0.82) 45%, rgba(10,30,23,0.52) 75%, rgba(10,30,23,0.36) 100%)',
            }}
          />
        </div>
      ) : null}

      <div className="relative mx-auto max-w-[1320px]">
        <p
          className={`mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] ${
            onPhoto ? 'text-[var(--c-clay-honey)]' : 'text-[var(--c-clay-roasted)]'
          }`}
        >
          {eyebrow}
        </p>
        <h1
          className={`max-w-3xl font-heading text-[32px] font-semibold leading-[1.1] tracking-tight md:text-[44px] ${
            onPhoto ? 'text-[var(--c-coconut-milk)]' : 'text-[var(--c-palm-deep)]'
          }`}
        >
          {title}
        </h1>
        {lead ? (
          <p
            className={`mt-5 max-w-2xl font-sans text-base leading-relaxed md:text-lg ${
              onPhoto ? 'text-[rgba(251,248,241,0.85)]' : 'text-[var(--c-text-warm)]'
            }`}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </section>
  )
}
