'use client'

import { useState } from 'react'
import { FAQS } from '@/lib/constants'

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null)

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <>
      <style>{`
        .faq-section {
          padding: clamp(64px, 10vw, 120px) clamp(20px, 5vw, 80px);
          background: var(--c-coconut-milk);
        }

        .faq-inner {
          max-width: 800px;
          margin: 0 auto;
        }

        .faq-eyebrow {
          font-family: var(--font-recia), sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--c-clay-roasted);
          margin-bottom: 16px;
        }

        .faq-heading {
          font-family: var(--font-erode), Georgia, serif;
          font-size: clamp(25px, 3vw, 38px);
          font-weight: 700;
          color: var(--c-palm-deep);
          line-height: 1.12;
          letter-spacing: -0.025em;
          margin: 0 0 48px;
        }

        .faq-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .faq-item {
          border-bottom: 1px solid var(--c-border-soft);
        }

        .faq-item:first-child {
          border-top: 1px solid var(--c-border-soft);
        }

        .faq-trigger {
          width: 100%;
          background: none;
          border: none;
          padding: 22px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
          text-align: left;
          transition: background-color 200ms ease;
          border-radius: 0;
        }

        .faq-trigger[aria-expanded="true"] {
          background: transparent;
        }

        .faq-question-text {
          font-family: var(--font-recia), sans-serif;
          font-size: 17px;
          font-weight: 500;
          color: var(--c-palm-deep);
          line-height: 1.5;
          transition: color 200ms ease;
        }

        .faq-trigger:hover .faq-question-text {
          color: var(--c-palm-forest);
        }

        .faq-trigger[aria-expanded="true"] .faq-question-text {
          color: var(--c-palm-deep);
          font-weight: 600;
        }

        .faq-icon {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-recia), sans-serif;
          font-size: 22px;
          font-weight: 300;
          color: var(--c-palm-forest);
          line-height: 1;
          transition: transform 250ms ease, color 200ms ease;
          user-select: none;
          border-radius: 50%;
          border: 1px solid var(--c-border-warm);
        }

        .faq-trigger[aria-expanded="true"] .faq-icon {
          transform: rotate(45deg);
          color: var(--c-coconut-milk);
          background: var(--c-palm-deep);
          border-color: var(--c-palm-deep);
        }

        /* Answer is always in DOM (for SEO + speakable schema) but visually
           collapsed when closed. max-height transition gives a smooth open
           with no JS measure — content < 1000px tall is safe for any FAQ. */
        .faq-answer-wrap {
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          visibility: hidden;
          transition:
            max-height 350ms cubic-bezier(0.4, 0, 0.2, 1),
            opacity   220ms ease,
            visibility 0s linear 350ms;
        }
        .faq-answer-wrap.is-open {
          max-height: 1000px;
          opacity: 1;
          visibility: visible;
          transition:
            max-height 400ms cubic-bezier(0.4, 0, 0.2, 1),
            opacity   280ms ease 80ms,
            visibility 0s linear 0s;
        }

        .faq-answer-inner {
          padding: 0 0 24px;
          padding-right: 40px;
        }

        .faq-answer {
          font-family: var(--font-recia), sans-serif;
          font-size: 16px;
          color: var(--text-tertiary);
          line-height: 1.75;
          margin: 0;
          padding: 18px 20px;
          background: var(--c-coconut-shell);
          border-radius: 12px;
          border-left: 3px solid var(--c-clay-roasted);
        }
      `}</style>

      <section
        id="faq"
        role="region"
        aria-label="Frequently asked questions"
        className="faq-section"
      >
        <div className="faq-inner">
          <p className="faq-eyebrow" aria-hidden="true">Got Questions?</p>
          <h2 className="faq-heading">Everything You&apos;ve Been Wondering</h2>

          {/* Each <li id={faq.id}> lets the JSON-LD speakable selector
              "#faq-X .faq-answer" resolve. The answer is ALWAYS in the DOM
              (visibility controlled via CSS max-height/opacity) so SEO
              crawlers + voice assistants can read it regardless of UI state. */}
          <ul className="faq-list" role="list" itemScope itemType="https://schema.org/FAQPage">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id
              const panelId = `faq-panel-${faq.id}`

              return (
                <li
                  key={faq.id}
                  id={faq.id}
                  className="faq-item"
                  itemScope
                  itemProp="mainEntity"
                  itemType="https://schema.org/Question"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="faq-trigger"
                    onClick={() => toggle(faq.id)}
                  >
                    <span className="faq-question-text" itemProp="name">
                      {faq.question}
                    </span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={faq.question}
                    className={`faq-answer-wrap ${isOpen ? 'is-open' : ''}`}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                  >
                    <div className="faq-answer-inner">
                      <p className="faq-answer" itemProp="text">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
