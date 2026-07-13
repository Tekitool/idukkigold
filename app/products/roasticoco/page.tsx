import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import VideoHero from '@/components/sections/VideoHero'
import TrustBar from '@/components/sections/TrustBar'
import { ProductJsonLd, FaqJsonLd, BreadcrumbJsonLd } from '@/components/seo/JsonLd'
import { ROASTICOCO } from '@/content/products'

/* ════════════════════════════════════════════════════════════════════════════
   /products/roasticoco — the flagship product page.
   This page carries the FULL product experience (the immersive sections the
   old homepage held) and is the reference template for every future product.
   ════════════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: ROASTICOCO.seo.title,
  description: ROASTICOCO.seo.description,
  alternates: { canonical: '/products/roasticoco' },
  openGraph: {
    title: ROASTICOCO.seo.title,
    description: ROASTICOCO.seo.description,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: ROASTICOCO.imageAlt }],
  },
}

const BrandStory = dynamic(() => import('@/components/sections/BrandStory'))
const IngredientCinema = dynamic(() => import('@/components/sections/IngredientCinema'))
const HowItWorks = dynamic(() => import('@/components/sections/HowItWorks'))
const RecipeHub = dynamic(() => import('@/components/sections/RecipeHub'))
const NutritionSection = dynamic(() => import('@/components/sections/NutritionSection'))
const WhyChoose = dynamic(() => import('@/components/sections/WhyChoose'))
const FAQ = dynamic(() => import('@/components/sections/FAQ'))
const OrderSection = dynamic(() => import('@/components/sections/OrderSection'))
const RecipeBot = dynamic(() => import('@/components/ai/RecipeBotWrapper'))

export default function RoasticocoPage() {
  return (
    <>
      <ProductJsonLd product={ROASTICOCO} />
      <FaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
          { name: 'ROASTICOCO', href: '/products/roasticoco' },
        ]}
      />
      <Header onDark />
      <main id="main">
        {/* Cinematic looping video hero; the product hero follows below */}
        <VideoHero />
        <Hero />
        <TrustBar />
        <IngredientCinema />
        <BrandStory />
        <HowItWorks />
        <RecipeHub />
        <NutritionSection />
        <WhyChoose />
        <FAQ />
        <OrderSection />
      </main>
      <Footer />
      <RecipeBot />
    </>
  )
}
