'use client'

import dynamic from 'next/dynamic'

const RecipeBot = dynamic(() => import('./RecipeBot'), { ssr: false, loading: () => null })

export default function RecipeBotWrapper() {
  /* COCO ships only when explicitly enabled — requires ANTHROPIC_API_KEY on
     the server plus NEXT_PUBLIC_ENABLE_RECIPEBOT=true at build time. */
  if (process.env.NEXT_PUBLIC_ENABLE_RECIPEBOT !== 'true') return null
  return <RecipeBot />
}
