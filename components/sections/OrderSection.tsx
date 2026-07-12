'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { EMAIL, WHATSAPP_NUMBER, whatsappLink } from '@/lib/constants'
import { WhatsAppIcon } from '@/components/ui/Button'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
})

type PackOption = 'single' | 'value'

const PACK_OPTIONS: Array<{
  id: PackOption
  label: string
  weight: string
  tag: string | null
  note: string
}> = [
  {
    id: 'single',
    label: 'Single Pack',
    weight: '100g',
    tag: null,
    note: 'Contact for Price',
  },
  {
    id: 'value',
    label: 'Value Pack',
    weight: '3 × 100g',
    tag: 'Best Value',
    note: 'Save More — Ask Us How',
  },
]

export default function OrderSection() {
  const [selected, setSelected] = useState<PackOption>('single')

  const selectedOption = PACK_OPTIONS.find((o) => o.id === selected)!

  const whatsappHref = whatsappLink(
    selected === 'value'
      ? 'Hi, I would like to order the ROASTICOCO Value Pack (3 packs). Please share price and delivery details.'
      : 'Hi, I would like to order ROASTICOCO. Please share the price and delivery details.'
  )

  return (
    <>
      <style>{`
        .order-section {
          background: var(--c-coconut-warm);
          overflow: hidden;
        }

        /* ── Urgency banner ── */
        .order-urgency-banner {
          width: 100%;
          background: linear-gradient(to right, var(--c-clay-deep), var(--c-clay-roasted));
          color: #FFFFFF;
          text-align: center;
          padding: 12px 20px;
          font-family: var(--font-recia), sans-serif;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.01em;
        }

        /* ── Section body ── */
        .order-body {
          padding: clamp(64px, 10vw, 120px) clamp(20px, 5vw, 80px);
          max-width: 1200px;
          margin: 0 auto;
        }

        .order-eyebrow {
          font-family: var(--font-recia), sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--c-clay-roasted);
          margin-bottom: 12px;
          text-align: center;
        }

        .order-heading {
          font-family: var(--font-erode), Georgia, serif;
          font-size: clamp(25px, 3vw, 38px);
          font-weight: 700;
          color: var(--c-palm-deep);
          line-height: 1.1;
          letter-spacing: -0.025em;
          text-align: center;
          margin: 0 0 12px;
        }

        .order-subheading {
          font-family: var(--font-recia), sans-serif;
          font-size: 16px;
          color: var(--text-tertiary);
          text-align: center;
          margin: 0 0 56px;
          line-height: 1.65;
        }

        /* ── Two-column layout ── */
        .order-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 64px);
          align-items: start;
        }

        @media (max-width: 768px) {
          .order-columns {
            grid-template-columns: 1fr;
          }
        }

        /* ── Product card ── */
        .order-product-card {
          background: var(--c-coconut-white);
          border: 1px solid var(--c-border-soft);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .order-product-image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          background: var(--c-coconut-shell);
        }

        .order-product-image-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 60% at 50% 60%, rgba(123,168,138,0.18) 0%, transparent 70%);
          pointer-events: none;
          z-index: 1;
        }

        .order-product-info {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .order-product-title {
          font-family: var(--font-erode), Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: var(--c-palm-deep);
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin: 0;
        }

        .order-product-weight {
          font-family: var(--font-recia), sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: var(--c-clay-roasted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .order-stars-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .order-stars {
          color: var(--c-clay-honey);
          font-size: 16px;
          letter-spacing: 2px;
        }

        .order-rating-text {
          font-family: var(--font-recia), sans-serif;
          font-size: 13px;
          color: var(--text-muted);
        }

        .order-benefits-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .order-benefit-item {
          font-family: var(--font-recia), sans-serif;
          font-size: 14px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 8px;
          line-height: 1.5;
        }

        /* ── Order options column ── */
        .order-options-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .order-pack-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .order-pack-option {
          background: var(--c-coconut-white);
          border: 1px solid var(--c-border-soft);
          border-radius: 14px;
          padding: 18px 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          transition: border-color 200ms ease, background-color 200ms ease, transform 180ms ease, box-shadow 200ms ease;
          text-align: left;
          width: 100%;
        }

        .order-pack-option:hover {
          border-color: var(--c-palm-sage);
          background: var(--c-coconut-white);
          transform: translateY(-1px);
          box-shadow: var(--shadow-sm);
        }

        .order-pack-option[data-selected="true"] {
          border-color: var(--c-palm-deep);
          background: var(--c-coconut-white);
          box-shadow: var(--shadow-md);
        }

        .order-pack-left {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .order-pack-label {
          font-family: var(--font-recia), sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: var(--c-palm-deep);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .order-pack-tag {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: var(--c-clay-roasted);
          color: #FFFFFF;
          padding: 3px 10px;
          border-radius: 999px;
        }

        .order-pack-weight {
          font-family: var(--font-recia), sans-serif;
          font-size: 13px;
          color: var(--text-muted);
        }

        .order-pack-note {
          font-family: var(--font-recia), sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: var(--c-clay-roasted);
          text-align: right;
          flex-shrink: 0;
        }

        .order-pack-radio {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid var(--c-border-warm);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 200ms ease;
        }

        .order-pack-option[data-selected="true"] .order-pack-radio {
          border-color: var(--c-palm-deep);
        }

        .order-pack-radio-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--c-palm-deep);
          opacity: 0;
          transition: opacity 200ms ease;
        }

        .order-pack-option[data-selected="true"] .order-pack-radio-dot {
          opacity: 1;
        }

        /* ── WhatsApp CTA ── */
        .order-whatsapp-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 18px 28px;
          background: #25D366;
          color: #fff;
          text-decoration: none;
          border-radius: var(--radius-pill, 999px);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 17px;
          font-weight: 600;
          transition: transform 180ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 180ms ease;
          border: none;
          cursor: pointer;
        }

        .order-whatsapp-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 30px rgba(37, 211, 102, 0.4);
        }

        .order-whatsapp-btn:active {
          transform: translateY(-1px);
        }

        /* ── Secondary CTAs ── */
        .order-secondary-ctas {
          display: flex;
          gap: 12px;
        }

        .order-secondary-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 16px;
          border: 1px solid var(--c-border-warm);
          border-radius: var(--radius-pill, 999px);
          background: var(--c-coconut-white);
          color: var(--c-palm-deep);
          text-decoration: none;
          font-family: var(--font-recia), sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: border-color 200ms ease, background-color 200ms ease, transform 180ms ease;
        }

        .order-secondary-btn:hover {
          border-color: var(--c-palm-deep);
          background: var(--c-coconut-warm);
          transform: translateY(-1px);
        }

        /* ── Delivery coverage ── */
        .order-delivery-note {
          font-family: var(--font-recia), sans-serif;
          font-size: 13px;
          color: var(--text-tertiary);
          text-align: center;
          line-height: 1.6;
          padding: 16px;
          background: var(--c-coconut-white);
          border-radius: 12px;
          border: 1px solid var(--c-border-soft);
        }
      `}</style>

      <section
        id="order"
        role="region"
        aria-label="Order ROASTICOCO"
        className="order-section"
        style={{ position: 'relative' }}
      >
        {/* Corner frond accent — desktop only, purely decorative */}
        <div
          aria-hidden="true"
          className="max-md:hidden"
          style={{
            position: 'absolute',
            left: '-90px',
            bottom: '-40px',
            width: '340px',
            opacity: 0.1,
            transform: 'rotate(24deg)',
            pointerEvents: 'none',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/elements/palm-frond.webp"
            alt=""
            style={{ width: '100%', height: 'auto' }}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>

        {/* Urgency banner */}
        <div className="order-urgency-banner" role="note" aria-label="Delivery offer">
          🚚 Free Delivery Across All UAE Emirates
        </div>

        <div className="order-body">
          <motion.p
            className="order-eyebrow"
            variants={fadeUp(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            Order Now
          </motion.p>

          <motion.h2
            className="order-heading"
            variants={fadeUp(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            Get ROASTICOCO Delivered to Your Door
          </motion.h2>

          <motion.p
            className="order-subheading"
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            Free delivery across all UAE — your delivery window is confirmed on WhatsApp.
          </motion.p>

          <div className="order-columns">
            {/* ── LEFT: Product card ── */}
            <motion.div
              variants={fadeUp(0.28)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <div className="order-product-card">
                <div className="order-product-image-wrap">
                  <div className="order-product-image-glow" aria-hidden="true" />
                  <Image
                    src="/images/roasticoco-pack.png"
                    alt="ROASTICOCO Premium Roasted Coconut Powder 100 g pack"
                    width={727}
                    height={1200}
                    sizes="(max-width: 768px) 90vw, 480px"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'relative', zIndex: 0, padding: '24px' }}
                  />
                </div>

                <div className="order-product-info">
                  <div>
                    <h3 className="order-product-title">
                      ROASTICOCO Premium Roasted Coconut Powder
                    </h3>
                    <span className="order-product-weight">100g</span>
                  </div>

                  <ul className="order-benefits-list" role="list" aria-label="Product benefits">
                    <li className="order-benefit-item">✅ Free UAE delivery</li>
                    <li className="order-benefit-item">✅ 9 natural ingredients</li>
                    <li className="order-benefit-item">✅ Zero added sugar (per label)</li>
                    <li className="order-benefit-item">✅ Vegetarian — green-dot marked</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* ── RIGHT: Order options ── */}
            <motion.div
              className="order-options-col"
              variants={fadeUp(0.36)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {/* Pack selection */}
              <div
                className="order-pack-options"
                role="radiogroup"
                aria-label="Select pack option"
              >
                {PACK_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    role="radio"
                    aria-checked={selected === option.id}
                    data-selected={selected === option.id ? 'true' : 'false'}
                    className="order-pack-option"
                    onClick={() => setSelected(option.id)}
                  >
                    <div className="order-pack-radio" aria-hidden="true">
                      <div className="order-pack-radio-dot" />
                    </div>

                    <div className="order-pack-left">
                      <span className="order-pack-label">
                        {option.label}
                        {option.tag && (
                          <span className="order-pack-tag">{option.tag}</span>
                        )}
                      </span>
                      <span className="order-pack-weight">{option.weight}</span>
                    </div>

                    <span className="order-pack-note">{option.note}</span>
                  </button>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="order-whatsapp-btn"
                aria-label={`Order ${selectedOption.label} on WhatsApp`}
              >
                <WhatsAppIcon size={22} />
                Order on WhatsApp
              </a>

              {/* Secondary CTAs */}
              <div className="order-secondary-ctas">
                <a
                  href={`tel:${WHATSAPP_NUMBER}`}
                  className="order-secondary-btn"
                  aria-label="Call us to order"
                >
                  📞 Call Us
                </a>
                <a
                  href={`mailto:${EMAIL}?subject=ROASTICOCO%20Order%20Enquiry`}
                  className="order-secondary-btn"
                  aria-label="Email us to order"
                >
                  ✉️ Email Us
                </a>
              </div>

              {/* Delivery coverage */}
              <p className="order-delivery-note">
                📍 Delivered across UAE: Dubai · Sharjah · Abu Dhabi · Ajman · RAK · Fujairah · UAQ
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
