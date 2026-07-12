import dynamic from 'next/dynamic'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CompanyHero from '@/components/home/CompanyHero'
import BrandPillars from '@/components/home/BrandPillars'

/* ════════════════════════════════════════════════════════════════════════════
   HOME — company-first landing page.
   Introduces Idukki Gold (trust, story, standards), previews featured
   products and recipes, and routes users to dedicated pages. The full
   product story lives at /products/roasticoco — never here.
   ════════════════════════════════════════════════════════════════════════════ */

const HeritageStory = dynamic(() => import('@/components/home/HeritageStory'))
const FeaturedProducts = dynamic(() => import('@/components/home/FeaturedProducts'))
const RecipesPreview = dynamic(() => import('@/components/home/RecipesPreview'))
const HomeCta = dynamic(() => import('@/components/home/HomeCta'))
const LogoCarousel = dynamic(() => import('@/components/sections/LogoCarousel'))
const RecipeBot = dynamic(() => import('@/components/ai/RecipeBotWrapper'))

export default function HomePage() {
  return (
    <>
      <Header onDark />
      <main id="main">
        <CompanyHero />
        <BrandPillars />
        <FeaturedProducts />
        <HeritageStory />
        <RecipesPreview />
        <HomeCta />
      </main>
      {/* Trust band between page content and Footer */}
      <LogoCarousel />
      <Footer />
      <RecipeBot />
    </>
  )
}
