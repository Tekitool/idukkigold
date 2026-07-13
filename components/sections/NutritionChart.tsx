'use client'

import { RadialBarChart, RadialBar, Legend, ResponsiveContainer } from 'recharts'

/* Imported ONLY via next/dynamic (ssr: false) from NutritionSection.
   Recharts children must be real recharts component types — wrapping
   RadialBar/Legend individually in next/dynamic makes the chart render
   an empty surface, so the whole chart lives in this one client file. */

export interface ChartDatum {
  name: string
  value: number
  max: number
  fill: string
}

/* Glossy top-lit gradients — one per nutrient — give the rings a 3D
   "glass tube" depth. Data rows reference them via fill: 'url(#ng-…)'. */
const GRADIENTS: Array<[string, string, string]> = [
  ['ng-fat',     '#E8A96B', '#8F4F1F'],
  ['ng-protein', '#C97B4A', '#6E3517'],
  ['ng-carbs',   '#9FC4AC', '#4A7C59'],
  ['ng-fiber',   '#3E8A6E', '#0F3B2E'],
]

export default function NutritionChart({ data }: { data: ChartDatum[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadialBarChart
        innerRadius="38%"
        outerRadius="96%"
        data={data}
        startAngle={180}
        endAngle={-180}
      >
        <defs>
          {GRADIENTS.map(([id, from, to]) => (
            <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={from} />
              <stop offset="100%" stopColor={to} />
            </linearGradient>
          ))}
        </defs>
        <RadialBar
          dataKey="value"
          cornerRadius={12}
          background={{ fill: 'rgba(28, 16, 8, 0.07)' }}
          isAnimationActive
          animationBegin={0}
          animationDuration={1100}
          animationEasing="ease-out"
        />
        <Legend
          iconSize={10}
          layout="horizontal"
          verticalAlign="bottom"
          align="center"
          wrapperStyle={{
            fontFamily: 'var(--font-dm-sans), sans-serif',
            fontSize: '11px',
            color: 'var(--brand-muted)',
            letterSpacing: '0.04em',
            paddingTop: '8px',
          }}
        />
      </RadialBarChart>
    </ResponsiveContainer>
  )
}
