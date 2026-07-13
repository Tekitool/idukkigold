'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { NUTRITION } from '@/lib/constants'

// ── Chart (client-only) ───────────────────────────────────────────────────
/* The whole chart is one dynamic import: recharts requires its children
   (RadialBar/Legend) to be real recharts types, so they must not be
   wrapped in next/dynamic individually — that renders an empty surface. */
const NutritionChart = dynamic(() => import('./NutritionChart'), { ssr: false })

// ── Chart datasets — coconut-green palette ───────────────────────────────
// Values per printed pack panel (LABEL-01). Fills reference the glossy
// gradients defined inside NutritionChart (clay → palm-forest family).
const chartData100g = [
  { name: 'Total Fat',  value: 35.39, max: 78,  fill: 'url(#ng-fat)' },
  { name: 'Protein',   value: 16.51, max: 50,  fill: 'url(#ng-protein)' },
  { name: 'Carbs',     value: 41.74, max: 300, fill: 'url(#ng-carbs)' },
  { name: 'Fiber',     value: 17.82, max: 28,  fill: 'url(#ng-fiber)' },
]

const chartDataServing = [
  { name: 'Total Fat',  value: 3.54, max: 78,  fill: 'url(#ng-fat)' },
  { name: 'Protein',   value: 1.65, max: 50,  fill: 'url(#ng-protein)' },
  { name: 'Carbs',     value: 4.17, max: 300, fill: 'url(#ng-carbs)' },
  { name: 'Fiber',     value: 1.78, max: 28,  fill: 'url(#ng-fiber)' },
]

// ── Nutrition table rows ──────────────────────────────────────────────────
type ViewMode = '100g' | 'serving'

function getNutritionRows(view: ViewMode) {
  const d = view === '100g' ? NUTRITION.per100g : NUTRITION.perTbsp
  return [
    { label: 'Calories',         value: d.calories,       unit: 'kcal' },
    { label: 'Total Fat',        value: d.totalFat,       unit: 'g' },
    { label: 'Saturated Fat',    value: d.saturatedFat,   unit: 'g', indent: true },
    { label: 'Trans Fat',        value: d.transFat,       unit: 'g', indent: true },
    { label: 'Cholesterol',      value: d.cholesterol,    unit: 'mg' },
    { label: 'Sodium',           value: d.sodium,         unit: 'mg' },
    { label: 'Carbohydrates',    value: d.carbohydrates,  unit: 'g' },
    { label: 'Dietary Fibre',    value: d.dietaryFiber,   unit: 'g', indent: true },
    { label: 'Total Sugars',     value: d.totalSugars,    unit: 'g', indent: true },
    { label: 'Added Sugars',     value: d.addedSugars,    unit: 'g', indent: true },
    { label: 'Protein',          value: d.protein,        unit: 'g' },
  ]
}

// ── Stat card ─────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string
  value: number
  unit: string
  color: string
}

function StatCard({ label, value, unit, color }: StatCardProps) {
  return (
    <div className="nutrition-stat-card">
      <div className="nutrition-stat-value" style={{ color }}>
        {value}<span className="nutrition-stat-unit">{unit}</span>
      </div>
      <div className="nutrition-stat-label">{label}</div>
    </div>
  )
}

// ── Preparation step ──────────────────────────────────────────────────────
interface PrepStepProps {
  step: number
  text: string
}

function PrepStep({ step, text }: PrepStepProps) {
  return (
    <div className="prep-step">
      <div className="prep-step-number" aria-hidden="true">{step}</div>
      <p className="prep-step-text">{text}</p>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function NutritionSection() {
  const [activeView, setActiveView] = useState<ViewMode>('100g')

  const chartData = activeView === '100g' ? chartData100g : chartDataServing
  const d = activeView === '100g' ? NUTRITION.per100g : NUTRITION.perTbsp
  const rows = getNutritionRows(activeView)

  return (
    <>
      <style>{`
        /* ── Section ── */
        .nutrition-section {
          background-color: var(--brand-espresso);
          padding: var(--space-3xl) var(--space-md);
        }

        .nutrition-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .nutrition-header {
          text-align: center;
          margin-bottom: var(--space-2xl);
        }

        .nutrition-label {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-xs);
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--brand-copper);
          margin-bottom: var(--space-xs);
        }

        .nutrition-headline {
          font-family: var(--font-erode), Georgia, serif;
          font-size: var(--type-h2);
          font-weight: 600;
          color: var(--brand-cream);
          letter-spacing: -0.025em;
          margin-bottom: var(--space-sm);
          line-height: 1.2;
        }

        .nutrition-sub {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-body-lg);
          color: var(--brand-muted);
          max-width: 560px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* ── Two-col layout ── */
        .nutrition-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-xl);
          align-items: start;
        }

        @media (max-width: 900px) {
          .nutrition-grid {
            grid-template-columns: 1fr;
          }
        }

        /* ── LEFT: pack photo side ── */
        .nutrition-photo-side {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        @media (max-width: 900px) {
          /* on mobile the numbers lead; the pack photo follows as evidence */
          .nutrition-photo-side {
            order: 2;
          }
        }

        /* ── Glass chart ──
           A frosted-glass card floating over glowing colour orbs; the
           backdrop blur diffuses the orbs so the glass reads as real. */
        .nutrition-chart-stage {
          position: relative;
          max-width: 460px;
          width: 100%;
          margin: 0 auto;
        }

        .nutrition-chart-stage::before,
        .nutrition-chart-stage::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          filter: blur(44px);
          z-index: 0;
          pointer-events: none;
        }

        .nutrition-chart-stage::before {
          width: 62%;
          height: 62%;
          top: -6%;
          left: 0;
          background: radial-gradient(circle, rgba(201, 130, 74, 0.55) 0%, rgba(201, 130, 74, 0) 70%);
        }

        .nutrition-chart-stage::after {
          width: 58%;
          height: 58%;
          bottom: -4%;
          right: 0;
          background: radial-gradient(circle, rgba(74, 124, 89, 0.5) 0%, rgba(74, 124, 89, 0) 70%);
        }

        .nutrition-chart-glass {
          position: relative;
          z-index: 1;
          aspect-ratio: 1;
          width: 100%;
          border-radius: 28px;
          padding: var(--space-md);
          background: linear-gradient(
            150deg,
            rgba(255, 255, 255, 0.62) 0%,
            rgba(255, 255, 255, 0.26) 52%,
            rgba(255, 255, 255, 0.46) 100%
          );
          backdrop-filter: blur(20px) saturate(1.35);
          -webkit-backdrop-filter: blur(20px) saturate(1.35);
          border: 1px solid rgba(255, 255, 255, 0.75);
          box-shadow:
            0 28px 56px -20px rgba(74, 44, 26, 0.32),
            0 6px 16px rgba(74, 44, 26, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            inset 0 -20px 36px -22px rgba(181, 98, 42, 0.2);
          overflow: hidden;
        }

        /* diagonal sheen sweeping across the glass */
        .nutrition-chart-glass::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            118deg,
            transparent 32%,
            rgba(255, 255, 255, 0.5) 46%,
            rgba(255, 255, 255, 0.12) 54%,
            transparent 66%
          );
          pointer-events: none;
        }

        /* lift the rings off the glass */
        .nutrition-chart-glass .recharts-radial-bar-sector {
          filter: drop-shadow(0 6px 10px rgba(28, 16, 8, 0.28));
        }

        /* centre KPI inside the donut */
        .nutrition-chart-kpi {
          position: absolute;
          top: calc(50% - 16px);
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          pointer-events: none;
          z-index: 2;
        }

        .nutrition-chart-kpi .kpi-value {
          display: block;
          font-family: var(--font-erode), Georgia, serif;
          font-size: clamp(30px, 3.4vw, 42px);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1;
          color: var(--c-palm-deep, #1F5D49);
        }

        .nutrition-chart-kpi .kpi-unit {
          font-size: 0.42em;
          font-weight: 500;
          margin-left: 3px;
          opacity: 0.75;
        }

        .nutrition-chart-kpi .kpi-per {
          display: block;
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-xs);
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--brand-muted);
          margin-top: 6px;
        }

        @media (max-width: 900px) {
          .nutrition-chart-stage {
            max-width: 360px;
          }
        }

        /* ── Toggle buttons ── */
        .nutrition-toggle {
          display: flex;
          gap: var(--space-xs);
          justify-content: center;
        }

        .nutrition-toggle-btn {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-sm);
          font-weight: 500;
          padding: 8px 20px;
          border-radius: var(--radius-pill);
          border: 1px solid rgba(181, 98, 42, 0.35);
          background: transparent;
          color: var(--brand-muted);
          cursor: pointer;
          transition:
            background-color 200ms ease,
            border-color 200ms ease,
            color 200ms ease;
          letter-spacing: 0.04em;
        }

        .nutrition-toggle-btn:hover {
          border-color: var(--brand-gold);
          color: var(--brand-cream);
        }

        .nutrition-toggle-btn.active {
          background: var(--brand-copper);
          border-color: var(--brand-copper);
          color: var(--brand-cream);
        }

        /* ── RIGHT: Stats + table ── */
        .nutrition-data-side {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        /* ── Stat cards 2×2 ── */
        .nutrition-stat-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-sm);
        }

        .nutrition-stat-card {
          background: var(--surface-elevated);
          border: 1px solid rgba(181, 98, 42, 0.2);
          border-radius: var(--radius-md);
          padding: var(--space-md);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .nutrition-stat-value {
          font-family: var(--font-erode), Georgia, serif;
          font-size: clamp(28px, 3.5vw, 42px);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1;
        }

        .nutrition-stat-unit {
          font-size: 0.55em;
          font-weight: 400;
          margin-left: 2px;
          opacity: 0.8;
        }

        .nutrition-stat-label {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-xs);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 500;
          color: var(--brand-muted);
        }

        /* ── Nutrition table ── */
        .nutrition-table {
          background: var(--surface-elevated);
          border: 1px solid rgba(181, 98, 42, 0.2);
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .nutrition-table-header {
          padding: 12px var(--space-md);
          background: rgba(181, 98, 42, 0.12);
          border-bottom: 1px solid rgba(181, 98, 42, 0.25);
          display: flex;
          justify-content: space-between;
        }

        .nutrition-table-header span {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-xs);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--brand-gold);
        }

        .nutrition-table-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px var(--space-md);
          border-bottom: 1px solid rgba(181, 98, 42, 0.08);
        }

        .nutrition-table-row:last-child {
          border-bottom: none;
        }

        .nutrition-table-row:nth-child(even) {
          background: rgba(255, 255, 255, 0.02);
        }

        .nutrition-row-label {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-sm);
          color: var(--brand-ivory);
          font-weight: 400;
        }

        .nutrition-row-label.indented {
          padding-left: var(--space-sm);
          color: var(--brand-muted);
          font-size: var(--type-xs);
        }

        .nutrition-row-value {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-sm);
          font-weight: 500;
          color: var(--brand-cream);
          text-align: right;
        }

        /* ── Pack-back photo card ── */
        .nutrition-pack-card {
          background: var(--surface-elevated);
          border: 1px solid rgba(181, 98, 42, 0.2);
          border-radius: var(--radius-md);
          padding: var(--space-sm);
        }

        .nutrition-pack-img {
          position: relative;
          width: 100%;
          aspect-ratio: 2 / 3;
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .nutrition-pack-caption {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-xs);
          color: var(--brand-muted);
          text-align: center;
          line-height: 1.5;
          padding: var(--space-sm) var(--space-xs) 4px;
          margin: 0;
        }

        /* ── Storage callout ── */
        .storage-callout {
          border-left: 3px solid var(--brand-copper);
          background: rgba(181, 98, 42, 0.08);
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
          padding: var(--space-md);
          display: flex;
          gap: var(--space-sm);
          align-items: flex-start;
        }

        .storage-callout-icon {
          font-size: 20px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .storage-callout-content {}

        .storage-callout-title {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-sm);
          font-weight: 600;
          color: var(--brand-copper);
          margin-bottom: 4px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .storage-callout-text {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-sm);
          color: var(--brand-ivory);
          line-height: 1.6;
        }

        /* ── Preparation timeline ── */
        .prep-section {
          margin-top: var(--space-xl);
          padding-top: var(--space-xl);
          border-top: 1px solid rgba(181, 98, 42, 0.2);
        }

        .prep-title {
          font-family: var(--font-erode), Georgia, serif;
          font-size: clamp(22px, 2.5vw, 30px);
          font-weight: 600;
          color: var(--brand-cream);
          letter-spacing: -0.02em;
          margin-bottom: var(--space-lg);
          text-align: center;
        }

        .prep-steps {
          display: flex;
          gap: 0;
          justify-content: center;
          flex-wrap: wrap;
          position: relative;
        }

        .prep-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
          min-width: 180px;
          max-width: 260px;
          padding: 0 var(--space-md);
          position: relative;
        }

        .prep-step:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 22px;
          right: -2px;
          width: 50%;
          height: 2px;
          background: linear-gradient(to right, var(--brand-copper), rgba(181, 98, 42, 0.2));
        }

        .prep-step:not(:first-child)::before {
          content: '';
          position: absolute;
          top: 22px;
          left: -2px;
          width: 50%;
          height: 2px;
          background: linear-gradient(to right, rgba(181, 98, 42, 0.2), var(--brand-copper));
        }

        .prep-step-number {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--brand-copper), var(--brand-gold));
          color: var(--brand-espresso);
          font-family: var(--font-erode), Georgia, serif;
          font-size: 20px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-sm);
          flex-shrink: 0;
          box-shadow: var(--shadow-md);
          position: relative;
          z-index: 1;
        }

        .prep-step-text {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: var(--type-sm);
          color: var(--brand-ivory);
          line-height: 1.55;
        }

        @media (max-width: 600px) {
          .prep-steps {
            flex-direction: column;
            align-items: center;
            gap: var(--space-md);
          }

          .prep-step::before,
          .prep-step::after {
            display: none;
          }

          .prep-step {
            min-width: unset;
            width: 100%;
            max-width: 320px;
          }
        }

        /* ── Recharts legend override ── */
        .recharts-legend-wrapper {
          padding-top: 8px !important;
        }
      `}</style>

      <section
        id="nutrition"
        role="region"
        aria-label="Nutrition information"
        className="nutrition-section"
      >
        <div className="nutrition-inner">

          {/* Header */}
          <header className="nutrition-header">
            <p className="nutrition-label">Nutrition</p>
            <h2 className="nutrition-headline">
              Straight From the Label
            </h2>
            <p className="nutrition-sub">
              Every figure below is transcribed from the printed pack panel
              (&ldquo;approximate composition per 100&nbsp;g&rdquo;). Per-tablespoon values are
              derived from the same label values (1&nbsp;tbsp&nbsp;≈&nbsp;10&nbsp;g).
            </p>
          </header>

          {/* Two-column layout */}
          <div className="nutrition-grid">

            {/* LEFT — the pack itself */}
            <div className="nutrition-photo-side">
              {/* Pack-back photo — the printed panel itself */}
              <figure className="nutrition-pack-card" style={{ margin: 0 }}>
                <div className="nutrition-pack-img">
                  <Image
                    src="/images/package-back.webp"
                    alt="Back of the ROASTICOCO pack showing the printed nutrition panel"
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <figcaption className="nutrition-pack-caption">
                  The back of every ROASTICOCO pack — the printed panel these
                  figures are transcribed from.
                </figcaption>
              </figure>

              {/* Storage callout */}
              <div className="storage-callout" role="note" aria-label="Storage instructions">
                <span className="storage-callout-icon" aria-hidden="true">🌡️</span>
                <div className="storage-callout-content">
                  <p className="storage-callout-title">Storage</p>
                  <p className="storage-callout-text">
                    Reseal airtight after use and store in a cool, dry place.
                    Best before 6 months from the packing date on your pack.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT — glass chart, stats, table */}
            <div className="nutrition-data-side">
              <div className="nutrition-chart-stage">
                <div className="nutrition-chart-glass">
                  <NutritionChart data={chartData} />
                  <div className="nutrition-chart-kpi" aria-hidden="true">
                    <span className="kpi-value">
                      {d.calories.toFixed(0)}
                      <span className="kpi-unit">kcal</span>
                    </span>
                    <span className="kpi-per">
                      {activeView === '100g' ? 'per 100 g' : 'per 1 tbsp'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Toggle */}
              <div className="nutrition-toggle" role="group" aria-label="View toggle">
                <button
                  className={`nutrition-toggle-btn${activeView === '100g' ? ' active' : ''}`}
                  onClick={() => setActiveView('100g')}
                  aria-pressed={activeView === '100g'}
                >
                  Per 100g
                </button>
                <button
                  className={`nutrition-toggle-btn${activeView === 'serving' ? ' active' : ''}`}
                  onClick={() => setActiveView('serving')}
                  aria-pressed={activeView === 'serving'}
                >
                  Per 1 tbsp (~10 g)
                </button>
              </div>

              {/* 2×2 stat cards */}
              <div className="nutrition-stat-grid">
                <StatCard
                  label="Calories"
                  value={parseFloat(d.calories.toFixed(0))}
                  unit="kcal"
                  color="var(--brand-amber)"
                />
                <StatCard
                  label="Total Fat"
                  value={parseFloat(d.totalFat.toFixed(2))}
                  unit="g"
                  color="var(--brand-gold)"
                />
                <StatCard
                  label="Dietary Fiber"
                  value={parseFloat(d.dietaryFiber.toFixed(2))}
                  unit="g"
                  color="#4A7C59"
                />
                <StatCard
                  label="Protein"
                  value={parseFloat(d.protein.toFixed(2))}
                  unit="g"
                  color="var(--brand-copper)"
                />
              </div>

              {/* Full nutrition table */}
              <div className="nutrition-table" role="table" aria-label="Full nutrition facts">
                <div className="nutrition-table-header" role="row">
                  <span role="columnheader">Nutrient</span>
                  <span role="columnheader">Amount</span>
                </div>
                {rows.map((row) => (
                  <div className="nutrition-table-row" key={row.label} role="row">
                    <span
                      className={`nutrition-row-label${row.indent ? ' indented' : ''}`}
                      role="cell"
                    >
                      {row.label}
                    </span>
                    <span className="nutrition-row-value" role="cell">
                      {row.value.toFixed(row.unit === 'kcal' ? 0 : 2)}{row.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preparation method */}
          <div className="prep-section">
            <h3 className="prep-title">How to Use ROASTICOCO</h3>
            <div className="prep-steps" role="list" aria-label="Preparation steps">
              <PrepStep step={1} text="Measure 1–2 tablespoons per curry serving 3–4 people" />
              <PrepStep step={2} text="Optional: dry roast 30 seconds on low heat to bloom aromas" />
              <PrepStep step={3} text="Add to curry during cooking or as a fragrant finishing touch" />
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
