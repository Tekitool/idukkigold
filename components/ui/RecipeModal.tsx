'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export interface Recipe {
  id: string
  title: string
  titleAr: string
  category: string
  prepTime: string
  cookTime: string
  servings: number
  difficulty: string
  roasticocoAmount: string
  description: string
  image: string
  ingredients: string[]
  steps: string[]
  tip: string
  tags: string[]
  featured: boolean
}

interface RecipeModalProps {
  recipe: Recipe
  onClose: () => void
}

export default function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // Trap focus inside modal
  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const focusable = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    el.addEventListener('keydown', handleTab)
    return () => el.removeEventListener('keydown', handleTab)
  }, [])

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose()
  }

  const difficultyColor =
    recipe.difficulty === 'Easy'
      ? 'var(--brand-amber)'
      : recipe.difficulty === 'Medium'
      ? 'var(--brand-copper)'
      : 'var(--brand-gold)'

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        background: 'rgba(15, 59, 46, 0.55)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-md)',
        overflowY: 'auto',
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Recipe: ${recipe.title}`}
        style={{
          background: 'var(--c-coconut-white)',
          border: '1px solid var(--c-border-soft)',
          borderRadius: 'var(--radius-xl)',
          maxWidth: '760px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
        }}
      >
        {/* Hero Image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 7',
            borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
            overflow: 'hidden',
          }}
        >
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            sizes="760px"
            style={{ objectFit: 'cover' }}
            priority
          />
          {/* Gradient overlay — darker bottom for title readability over image */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, transparent 40%, rgba(15,59,46,0.85) 100%)',
            }}
          />
          {/* Category pill on image — frosted white */}
          <div
            style={{
              position: 'absolute',
              top: 'var(--space-sm)',
              left: 'var(--space-sm)',
              background: 'rgba(255, 255, 255, 0.92)',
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
          {/* Title over image */}
          <div
            style={{
              position: 'absolute',
              bottom: 'var(--space-md)',
              left: 'var(--space-md)',
              right: 'var(--space-xl)',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-erode)',
                fontSize: 'clamp(24px, 3.5vw, 36px)',
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                margin: 0,
                textShadow: '0 2px 16px rgba(15,59,46,0.5)',
              }}
            >
              {recipe.title}
            </h2>
          </div>
        </div>

        {/* Close Button */}
        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label="Close recipe modal"
          style={{
            position: 'absolute',
            top: 'var(--space-sm)',
            right: 'var(--space-sm)',
            background: 'rgba(255, 255, 255, 0.92)',
            border: '1px solid var(--c-border-soft)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderRadius: 'var(--radius-pill)',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--brand-cream)',
            fontSize: '18px',
            lineHeight: 1,
            transition: 'background-color 200ms ease, border-color 200ms ease',
            zIndex: 10,
          }}
        >
          ×
        </button>

        {/* Body */}
        <div style={{ padding: 'var(--space-md)' }}>
          {/* Meta row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
              marginBottom: 'var(--space-md)',
            }}
          >
            <MetaBadge icon="⏱" label="Prep" value={recipe.prepTime} />
            <MetaBadge icon="🔥" label="Cook" value={recipe.cookTime} />
            <MetaBadge icon="👥" label="Serves" value={String(recipe.servings)} />
            <MetaBadge
              icon="📊"
              label="Difficulty"
              value={recipe.difficulty}
              valueColor={difficultyColor}
            />
            <MetaBadge icon="🥥" label="ROASTICOCO" value={recipe.roasticocoAmount} highlight />
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: 'var(--font-dm-sans)',
              fontSize: 'var(--type-body-lg)',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: 'var(--space-md)',
            }}
          >
            {recipe.description}
          </p>

          {/* Two-column: Ingredients + Steps */}
          <div
            className="recipe-modal-columns"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.6fr',
              gap: 'var(--space-md)',
              alignItems: 'start',
            }}
          >
            {/* Ingredients */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-erode)',
                  fontSize: '22px',
                  fontWeight: 600,
                  color: 'var(--brand-gold)',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                Ingredients
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {recipe.ingredients.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      padding: '6px 0',
                      borderBottom: '1px solid rgba(181,98,42,0.12)',
                      fontFamily: 'var(--font-dm-sans)',
                      fontSize: 'var(--type-sm)',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--brand-copper)',
                        flexShrink: 0,
                        marginTop: '2px',
                      }}
                    >
                      ·
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-erode)',
                  fontSize: '22px',
                  fontWeight: 600,
                  color: 'var(--brand-gold)',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                Method
              </h3>
              <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {recipe.steps.map((step, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 'var(--space-sm)',
                      marginBottom: 'var(--space-sm)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-erode)',
                        fontSize: '20px',
                        fontWeight: 700,
                        color: 'var(--brand-copper)',
                        opacity: 0.7,
                        flexShrink: 0,
                        lineHeight: 1.4,
                        minWidth: '28px',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p
                      style={{
                        fontFamily: 'var(--font-dm-sans)',
                        fontSize: 'var(--type-sm)',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.65,
                        margin: 0,
                      }}
                    >
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Chef Tip */}
          <div
            style={{
              marginTop: 'var(--space-md)',
              background: 'rgba(181, 98, 42, 0.08)',
              border: '1px solid rgba(181, 98, 42, 0.25)',
              borderLeft: '3px solid var(--brand-copper)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-sm) var(--space-md)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: 'var(--type-xs)',
                color: 'var(--brand-copper)',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                fontWeight: 600,
                marginBottom: '6px',
              }}
            >
              Pro Tip
            </p>
            <p
              style={{
                fontFamily: 'var(--font-playfair)',
                fontStyle: 'italic',
                fontSize: 'var(--type-body)',
                color: 'var(--brand-amber)',
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {recipe.tip}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .recipe-modal-columns {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}

function MetaBadge({
  icon,
  label,
  value,
  valueColor,
  highlight = false,
}: {
  icon: string
  label: string
  value: string
  valueColor?: string
  highlight?: boolean
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: highlight ? 'rgba(212, 168, 83, 0.12)' : 'rgba(255,255,255,0.04)',
        border: highlight
          ? '1px solid rgba(212, 168, 83, 0.35)'
          : '1px solid rgba(181, 98, 42, 0.18)',
        borderRadius: 'var(--radius-pill)',
        padding: '5px 12px',
      }}
    >
      <span style={{ fontSize: '13px' }}>{icon}</span>
      <span
        style={{
          fontFamily: 'var(--font-dm-sans)',
          fontSize: 'var(--type-xs)',
          color: 'var(--brand-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {label}:
      </span>
      <span
        style={{
          fontFamily: 'var(--font-dm-sans)',
          fontSize: 'var(--type-sm)',
          color: valueColor ?? (highlight ? 'var(--brand-gold)' : 'var(--brand-cream)'),
          fontWeight: 500,
        }}
      >
        {value}
      </span>
    </div>
  )
}
