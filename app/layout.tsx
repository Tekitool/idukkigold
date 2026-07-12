import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import SchemaMarkup from '@/components/seo/SchemaMarkup'
import { SITE_URL, COMPANY } from '@/content/company'

const recia = localFont({
  src: [
    { path: '../src/fonts/Recia-Regular.woff2', weight: '400' },
    { path: '../src/fonts/Recia-Medium.woff2', weight: '500' },
  ],
  variable: '--font-recia',
  display: 'swap',
})

const erode = localFont({
  src: [
    { path: '../src/fonts/Erode-Light.woff2', weight: '300' },
    { path: '../src/fonts/Erode-Regular.woff2', weight: '400' },
    { path: '../src/fonts/Erode-Medium.woff2', weight: '500' },
    { path: '../src/fonts/Erode-Semibold.woff2', weight: '600' },
    { path: '../src/fonts/Erode-Bold.woff2', weight: '700' },
  ],
  variable: '--font-erode',
  display: 'swap',
})

/* Signika — clean modern sans used for the ROASTICOCO wordmark.
   Self-hosted (no Google Fonts runtime dependency — better CWV + privacy). */
const signika = localFont({
  src: [
    { path: '../src/fonts/Signika-Regular.woff2', weight: '400' },
    { path: '../src/fonts/Signika-SemiBold.woff2', weight: '600' },
    { path: '../src/fonts/Signika-Bold.woff2', weight: '700' },
  ],
  variable: '--font-signika',
  display: 'swap',
})

/* ── Company-first metadata ──────────────────────────────────────────────
   The site represents Idukki Gold UAE (the company). Product pages carry
   their own product metadata. Only verifiable claims appear here. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Idukki Gold UAE — Authentic Kerala Food Products | Home of ROASTICOCO',
    template: '%s | Idukki Gold UAE',
  },
  description:
    'Idukki Gold brings authentic Kerala food products to the UAE — home of ROASTICOCO, the roasted & spiced coconut powder that is a complete curry base in one ingredient. Natural ingredients, free UAE delivery, order on WhatsApp.',
  applicationName: 'Idukki Gold UAE',
  generator: 'Next.js',
  keywords: [
    /* company */
    'Idukki Gold UAE',
    'Kerala food products UAE',
    'authentic Kerala spices Dubai',
    /* product */
    'ROASTICOCO',
    'roasted coconut powder UAE',
    'coconut curry powder Dubai',
    'Kerala curry masala UAE',
    'premium coconut powder Dubai',
    /* buyer intent */
    'where to buy roasted coconut powder in Dubai',
    'order Kerala spices online UAE',
    'free delivery coconut powder Dubai',
    'WhatsApp order spice powder Dubai',
    /* category & cultural */
    'nadan masala Dubai',
    'South Indian masala Dubai',
    'ready made curry powder Dubai',
    'Malayali grocery Dubai',
  ],
  authors: [{ name: 'Idukki Gold', url: SITE_URL }],
  creator: 'Idukki Gold',
  category: 'Food & Beverages',
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: SITE_URL,
    siteName: COMPANY.displayName,
    title: 'Idukki Gold UAE — Authentic Kerala Food Products',
    description:
      'Home of ROASTICOCO — roasted & spiced coconut powder, a complete Kerala curry base in one ingredient. Natural ingredients, free UAE delivery.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ROASTICOCO Premium Roasted Coconut Powder by Idukki Gold — UAE',
        type: 'image/jpeg',
      },
    ],
    countryName: 'United Arab Emirates',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Idukki Gold UAE — Authentic Kerala Food Products',
    description:
      'Home of ROASTICOCO — a complete Kerala curry base in one ingredient. Natural ingredients, free UAE delivery, order on WhatsApp.',
    images: [
      {
        url: '/twitter-card.jpg',
        alt: 'ROASTICOCO Premium Roasted Coconut Powder by Idukki Gold — UAE',
      },
    ],
  },
  alternates: {
    canonical: SITE_URL,
    /* Arabic (/ar) alternates will be declared here once the locale routes
       actually exist — advertising 404 alternates harms crawl trust. */
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  /* Search-engine verification tokens: set real values via env when issued.
     Placeholder strings must never ship. */
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
  other: {
    'geo.region': 'AE-DU',
    'geo.placename': 'Dubai, United Arab Emirates',
  },
}

export const viewport: Viewport = {
  themeColor: '#FBF8F1',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${recia.variable} ${erode.variable} ${signika.variable}`}>
      <head>
        <SchemaMarkup />
      </head>
      <body className="font-sans" suppressHydrationWarning>
        {/* Skip to main content — visible when keyboard-focused */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--c-palm-deep)] focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-semibold focus:text-[var(--c-coconut-milk)] focus:shadow-lg"
        >
          Skip to content
        </a>

        {/* Grain overlay — fixed, pointer-events-none, on top of everything */}
        <div className="grain-overlay" aria-hidden="true" />

        {children}
      </body>
    </html>
  )
}
