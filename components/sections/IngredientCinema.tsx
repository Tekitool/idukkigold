'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { INGREDIENTS } from '@/lib/constants'

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1.0, 0.3, 1] as [number, number, number, number] },
  },
}

import Parallax from '@/components/ui/Parallax'

export default function IngredientCinema() {
  return (
    <section
      id="ingredients"
      role="region"
      aria-label="Ingredients"
      style={{
        backgroundColor: 'var(--surface-base)',
        padding: 'var(--space-2xl) var(--space-sm)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 var(--space-md)',
        }}
      >
        {/* Section Header — anchored by the real bowl-and-coconut artwork
            from the pack (extracted from LABEL-01 print files). */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 'var(--space-xl)',
          }}
        >
          <Parallax speed={26} className="ic-art-wrap">
            {/* next/image serves DPR-matched variants at q=90 so the powder
                bowl stays crystal-sharp on retina screens */}
            <Image
              src="/images/roasticoco-powder.webp"
              alt=""
              aria-hidden="true"
              width={1200}
              height={1200}
              sizes="(max-width: 768px) 340px, 430px"
              quality={90}
              style={{
                width: 'clamp(260px, 36vw, 430px)',
                height: 'auto',
                margin: '0 auto 18px',
                filter: 'drop-shadow(0 18px 30px rgba(15,59,46,0.18))',
                pointerEvents: 'none',
              }}
            />
          </Parallax>
          <h2
            style={{
              fontFamily: 'var(--font-erode)',
              fontSize: 'var(--type-h2)',
              color: 'var(--c-palm-deep)',
              marginBottom: 'var(--space-sm)',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
            }}
          >
            Nine Ingredients. One Perfect Blend.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-recia)',
              fontSize: 'var(--type-body-lg)',
              color: 'var(--text-tertiary)',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Every element hand-selected for flavor, authenticity, and nutrition.
          </p>
        </div>

        {/* Ingredient Grid */}
        <motion.div
          className="ingredient-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-md)',
          }}
        >
          {INGREDIENTS.map((ingredient) => (
            <IngredientCard
              key={ingredient.id}
              ingredient={ingredient}
            />
          ))}
        </motion.div>
      </div>

      <style>{`
        /* grid items must never inflate to an image's intrinsic width */
        .ingredient-grid > * {
          min-width: 0;
        }
        @media (max-width: 1024px) {
          .ingredient-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .ingredient-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

/* NOTE: healthBenefit was removed deliberately — per-ingredient health
   outcomes are unverified claims (see product/roasticoco/claims-and-usps.md
   "do-not-claim"). Only sensory/provenance copy renders here. */
interface Ingredient {
  id: number
  name: string
  nameAr: string
  origin: string
  flavorNote: string
  emoji: string
  color: string
  image: string
  /** Front-face bowl photo (4:5) — overrides `image` when present. */
  imageBowl?: string
  /** Back-face close-up on white (square). */
  imageDetail?: string
  description: string
}

function IngredientCard({ ingredient }: { ingredient: Ingredient }) {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleClick = () => {
    setIsFlipped((prev) => !prev)
  }

  return (
    <motion.div
      variants={cardVariants}
      className="ic-flip"
      style={{
        position: 'relative',
        cursor: 'pointer',
        perspective: '1200px',
      }}
      onClick={handleClick}
      aria-label={`${ingredient.name} — click to flip for details`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
      }}
    >
      {/* Grid-stacked faces: the card is as tall as its TALLEST face, so
          the back's full description always fits — any text, any width.
          The front's 3:4 aspect sets the minimum height. */}
      <div
        className="ingredient-card"
        style={{
          display: 'grid',
          /* the single track must never exceed the card: an implicit `auto`
             column would size to the image's max-content and overflow */
          gridTemplateColumns: 'minmax(0, 1fr)',
          width: '100%',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Invisible 3:4 spacer — sets the card's MINIMUM height; the grid
            row still grows to the tallest face, so full descriptions always
            fit and both faces stretch to exactly the same size */}
        <div
          aria-hidden="true"
          style={{
            gridArea: '1 / 1',
            width: '100%',
            aspectRatio: '3 / 4',
            visibility: 'hidden',
            pointerEvents: 'none',
          }}
        />

        {/* FRONT FACE */}
        <div
          className="card-front"
          style={{
            gridArea: '1 / 1',
            position: 'relative',
            width: '100%',
            minWidth: 0,
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}
          aria-hidden={isFlipped}
        >
          {/* Ingredient Image — bowl photo when uploaded, placeholder until */}
          <Image
            src={ingredient.imageBowl ?? ingredient.image}
            alt={ingredient.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />

          {/* Gradient overlay — roasted-brown wash from the top, fading out
              behind the name label; the photo runs clean to the bottom edge */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, rgba(28,16,8,0.78) 0%, rgba(28,16,8,0.34) 26%, transparent 50%)',
            }}
          />

          {/* Emoji Badge — top right */}
          <div
            style={{
              position: 'absolute',
              top: 'var(--space-sm)',
              right: 'var(--space-sm)',
              fontSize: '24px',
              lineHeight: 1,
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid var(--c-border-soft)',
              borderRadius: 'var(--radius-pill)',
              padding: '6px 10px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {ingredient.emoji}
          </div>

          {/* Ingredient Name — top left, over the brown wash */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: '64px', /* clear the emoji chip in the top-right corner */
              padding: 'var(--space-md)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-erode)',
                fontSize: 'clamp(24px, 2vw, 28px)',
                fontWeight: 650,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.12,
                margin: 0,
                textShadow: '0 1px 14px rgba(28,16,8,0.5)',
              }}
            >
              {ingredient.name}
            </p>
            {/* Origin pill — same shape language as the old back-face badge,
                on a solid cream ground so it stays legible over the photo */}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginTop: '10px',
                background: 'rgba(253, 246, 236, 0.92)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(181, 98, 42, 0.35)',
                borderRadius: 'var(--radius-pill)',
                padding: '4px 12px',
                boxShadow: '0 2px 10px rgba(28, 16, 8, 0.25)',
              }}
            >
              <span style={{ fontSize: '11px', lineHeight: 1 }} aria-hidden="true">📍</span>
              <span
                style={{
                  fontFamily: 'var(--font-dm-sans)',
                  fontSize: 'var(--type-xs)',
                  color: 'var(--brand-copper)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  fontWeight: 600,
                }}
              >
                {ingredient.origin}
              </span>
            </span>
          </div>
        </div>

        {/* BACK FACE — close-up on top, all content below */}
        <div
          className="card-back"
          style={{
            gridArea: '1 / 1',
            position: 'relative',
            width: '100%',
            minWidth: 0,
            borderRadius: 'var(--radius-lg)',
            /* pure white when the close-up exists so its background blends
               seamlessly into the card */
            background: ingredient.imageDetail ? '#FFFFFF' : 'var(--c-coconut-white)',
            border: '1px solid var(--c-border-soft)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-md)',
          }}
          aria-hidden={!isFlipped}
        >
          {/* Close-up — full card width at the photo's natural 5:4 ratio:
              both edges touch the card, nothing is cropped, and the pure
              white backdrop merges seamlessly into the white card. */}
          {ingredient.imageDetail ? (
            <div style={{ width: '100%', flexShrink: 0, background: '#FFFFFF' }}>
              <Image
                src={ingredient.imageDetail}
                alt={`${ingredient.name} — close-up`}
                width={1500}
                height={1200}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          ) : null}

          {/* Text content */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: ingredient.imageDetail ? '5px' : 'var(--space-xs)',
              padding: ingredient.imageDetail
                ? '6px var(--space-md) 12px'
                : 'var(--space-md)',
              flexGrow: 1,
              minHeight: 0,
            }}
          >
          {/* Back: Ingredient Name */}
          <h3
            style={{
              fontFamily: 'var(--font-erode)',
              fontSize: ingredient.imageDetail
                ? 'clamp(21px, 2.2vw, 24px)'
                : 'clamp(22px, 2.5vw, 28px)',
              fontWeight: 700,
              color: 'var(--c-palm-deep)',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            {ingredient.name}
          </h3>

          {/* Flavor Note — hugs the name (origin lives on the front pill) */}
          <p
            style={{
              fontFamily: 'var(--font-playfair)',
              fontStyle: 'italic',
              fontSize: 'var(--type-sm)',
              color: 'var(--brand-muted)',
              margin: ingredient.imageDetail ? '0 0 4px' : '4px 0',
            }}
          >
            &ldquo;{ingredient.flavorNote}&rdquo;
          </p>

          {ingredient.imageDetail ? null : (
            <div
              style={{
                height: '1px',
                background: 'rgba(181, 98, 42, 0.2)',
              }}
            />
          )}

          {/* Description — clamped when the close-up shares the card */}
          <p
            className="ic-back-desc"
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: 'var(--type-sm)',
              color: 'var(--text-secondary)',
              lineHeight: ingredient.imageDetail ? 1.55 : 1.65,
              margin: 0,
              flexGrow: ingredient.imageDetail ? 0 : 1,
              /* no clamp: the grid-stacked card grows to fit the full text */
              flexShrink: 0,
            }}
          >
            {ingredient.description}
          </p>

          {/* Flip hint — pinned to the bottom edge */}
          <p
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: 'var(--type-xs)',
              color: 'var(--brand-muted)',
              textAlign: 'center',
              margin: 0,
              marginTop: 'auto',
              opacity: 0.6,
            }}
          >
            Tap to flip back
          </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
