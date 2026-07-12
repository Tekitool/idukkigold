'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { RECIPES } from '@/lib/constants'
import RecipeModal from '@/components/ui/RecipeModal'
import type { Recipe } from '@/components/ui/RecipeModal'

export type { Recipe }

const CATEGORIES = ['All', 'Meat', 'Poultry', 'Fish', 'Vegetarian', 'Egg'] as const

export default function RecipeHub() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return (RECIPES as Recipe[]).filter((recipe) => {
      const matchesCategory =
        activeCategory === 'All' || recipe.category === activeCategory
      const matchesSearch =
        !q ||
        recipe.title.toLowerCase().includes(q) ||
        recipe.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        recipe.category.toLowerCase().includes(q)
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, activeCategory])

  return (
    <>
      <section
        id="recipes"
        role="region"
        aria-label="Recipes"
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
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
            <motion.h2
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: [0.16, 1.0, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-erode)',
                fontSize: 'var(--type-h2)',
                color: 'var(--brand-cream)',
                marginBottom: 'var(--space-sm)',
                lineHeight: 1.15,
              }}
            >
              One Blend. Endless Dishes.
            </motion.h2>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1.0, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: 'var(--type-body-lg)',
                color: 'var(--brand-muted)',
                maxWidth: '580px',
                margin: '0 auto',
              }}
            >
              From slow-cooked Kerala classics to quick weeknight curries — ROASTICOCO
              elevates them all.
            </motion.p>
          </div>

          {/* Search + Filter Controls */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1.0, 0.3, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-sm)',
              alignItems: 'center',
              marginBottom: 'var(--space-xl)',
            }}
          >
            {/* Search Input */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '440px' }}>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '16px',
                  pointerEvents: 'none',
                  color: 'var(--brand-muted)',
                }}
              >
                🔍
              </span>
              <input
                type="search"
                placeholder="Search recipes or ingredients…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search recipes"
                style={{
                  width: '100%',
                  background: 'var(--surface-elevated)',
                  border: '1px solid rgba(181, 98, 42, 0.3)',
                  borderRadius: 'var(--radius-pill)',
                  padding: '12px 16px 12px 44px',
                  fontFamily: 'var(--font-dm-sans)',
                  fontSize: 'var(--type-body)',
                  color: 'var(--brand-cream)',
                  outline: 'none',
                  transition: 'border-color 200ms ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-gold)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(181, 98, 42, 0.3)'
                }}
              />
            </div>

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label="Filter by category"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-xs)',
                justifyContent: 'center',
              }}
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={isActive}
                    style={{
                      fontFamily: 'var(--font-dm-sans)',
                      fontSize: 'var(--type-sm)',
                      fontWeight: isActive ? 600 : 400,
                      padding: '6px 18px',
                      borderRadius: 'var(--radius-pill)',
                      border: isActive
                        ? '1px solid var(--brand-gold)'
                        : '1px solid rgba(181, 98, 42, 0.3)',
                      background: isActive
                        ? 'var(--brand-gold)'
                        : 'transparent',
                      color: isActive
                        ? 'var(--brand-espresso)'
                        : 'var(--brand-cream)',
                      cursor: 'pointer',
                      transition:
                        'background-color 180ms ease, color 180ms ease, border-color 180ms ease',
                    }}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* Results count */}
            {(searchQuery || activeCategory !== 'All') && (
              <p
                style={{
                  fontFamily: 'var(--font-dm-sans)',
                  fontSize: 'var(--type-sm)',
                  color: 'var(--brand-muted)',
                  margin: 0,
                }}
              >
                {filteredRecipes.length === 0
                  ? 'No recipes found'
                  : `${filteredRecipes.length} recipe${filteredRecipes.length !== 1 ? 's' : ''} found`}
              </p>
            )}
          </motion.div>

          {/* Recipe Grid */}
          {filteredRecipes.length > 0 ? (
            <motion.div
              className="recipe-grid"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 'var(--space-md)',
              }}
            >
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onSelect={() => setSelectedRecipe(recipe)}
                />
              ))}
            </motion.div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: 'var(--space-2xl) 0',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-erode)',
                  fontSize: 'var(--type-h3)',
                  color: 'var(--brand-muted)',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                No recipes found
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-dm-sans)',
                  fontSize: 'var(--type-body)',
                  color: 'var(--brand-muted)',
                }}
              >
                Try a different search term or category.
              </p>
            </div>
          )}
        </div>

        <style>{`
          @media (max-width: 1024px) {
            .recipe-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 640px) {
            .recipe-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </>
  )
}

function RecipeCard({
  recipe,
  onSelect,
}: {
  recipe: Recipe
  onSelect: () => void
}) {
  const difficultyColor =
    recipe.difficulty === 'Easy'
      ? 'var(--brand-amber)'
      : recipe.difficulty === 'Medium'
      ? 'var(--brand-copper)'
      : 'var(--brand-gold)'

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1.0, 0.3, 1] } },
      }}
      className="recipe-card"
      style={{
        background: 'var(--surface-elevated)',
        border: '1px solid rgba(181, 98, 42, 0.15)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-md)',
        transition: 'transform 300ms cubic-bezier(0.16, 1.0, 0.30, 1), box-shadow 300ms ease',
      }}
    >
      {/* Image block */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 10',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectFit: 'cover', transition: 'transform 400ms ease' }}
          className="recipe-card-img"
        />
        {/* Gradient overlay — light wash for premium feel */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 50%, rgba(15,59,46,0.65) 100%)',
            pointerEvents: 'none',
          }}
        />
        {/* Category pill — frosted white */}
        <div
          style={{
            position: 'absolute',
            top: 'var(--space-sm)',
            left: 'var(--space-sm)',
            background: 'rgba(255,255,255,0.92)',
            border: '1px solid var(--c-border-soft)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderRadius: 'var(--radius-pill)',
            padding: '4px 12px',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-recia)',
              fontSize: 'var(--type-xs)',
              color: 'var(--c-palm-deep)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              fontWeight: 600,
            }}
          >
            {recipe.category}
          </span>
        </div>
        {/* Featured badge */}
        {recipe.featured && (
          <div
            style={{
              position: 'absolute',
              top: 'var(--space-sm)',
              right: 'var(--space-sm)',
              background: 'var(--c-clay-roasted)',
              borderRadius: 'var(--radius-pill)',
              padding: '4px 12px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-recia)',
                fontSize: 'var(--type-xs)',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 700,
              }}
            >
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: 'var(--space-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-xs)',
          flexGrow: 1,
        }}
      >
        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-erode)',
            fontSize: '22px',
            fontWeight: 600,
            color: 'var(--brand-cream)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {recipe.title}
        </h3>

        {/* Meta row: time / servings / difficulty */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            alignItems: 'center',
          }}
        >
          <MetaChip icon="⏱" text={`${recipe.prepTime} + ${recipe.cookTime}`} />
          <MetaChip icon="👥" text={`Serves ${recipe.servings}`} />
          <span
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: 'var(--type-xs)',
              color: difficultyColor,
              fontWeight: 500,
            }}
          >
            {recipe.difficulty}
          </span>
        </div>

        {/* Description — 2-line clamp */}
        <p
          style={{
            fontFamily: 'var(--font-dm-sans)',
            fontSize: 'var(--type-sm)',
            color: 'var(--brand-muted)',
            lineHeight: 1.65,
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {recipe.description}
        </p>

        {/* ROASTICOCO Amount */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(212, 168, 83, 0.08)',
            border: '1px solid rgba(212, 168, 83, 0.2)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 10px',
          }}
        >
          <span style={{ fontSize: '14px' }}>🥥</span>
          <span
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: 'var(--type-xs)',
              color: 'var(--brand-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Uses:
          </span>
          <span
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: 'var(--type-sm)',
              color: 'var(--brand-amber)',
              fontWeight: 500,
            }}
          >
            {recipe.roasticocoAmount}
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={onSelect}
          aria-label={`View full recipe for ${recipe.title}`}
          style={{
            marginTop: 'auto',
            paddingTop: 'var(--space-xs)',
            background: 'transparent',
            border: '1px solid var(--brand-copper)',
            borderRadius: 'var(--radius-pill)',
            padding: '10px 20px',
            fontFamily: 'var(--font-dm-sans)',
            fontSize: 'var(--type-sm)',
            color: 'var(--brand-cream)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition:
              'border-color 200ms ease, background-color 200ms ease, transform 180ms cubic-bezier(0.34,1.56,0.64,1)',
            width: '100%',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.borderColor = 'var(--brand-gold)'
            el.style.backgroundColor = 'rgba(212,168,83,0.08)'
            el.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.borderColor = 'var(--brand-copper)'
            el.style.backgroundColor = 'transparent'
            el.style.transform = 'translateY(0)'
          }}
        >
          View Recipe <span aria-hidden="true">→</span>
        </button>
      </div>

      <style>{`
        .recipe-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }
        .recipe-card:hover .recipe-card-img {
          transform: scale(1.04);
        }
      `}</style>
    </motion.article>
  )
}

function MetaChip({ icon, text }: { icon: string; text: string }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        fontFamily: 'var(--font-dm-sans)',
        fontSize: 'var(--type-xs)',
        color: 'var(--brand-muted)',
      }}
    >
      <span aria-hidden="true">{icon}</span>
      {text}
    </span>
  )
}
