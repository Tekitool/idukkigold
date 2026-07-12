import { SITE_URL } from '@/content/company'
import { ORG_ID, LOCAL_ID } from '@/components/seo/SchemaMarkup'
import type { Product } from '@/content/products'
import type { Recipe } from '@/content/recipes'
import { ENTITIES } from '@/content/company'
import { FAQS } from '@/lib/constants'

/* ════════════════════════════════════════════════════════════════════════════
   Per-page JSON-LD builders (honest by construction)
   ────────────────────────────────────────────────────────────────────────────
   • ProductJsonLd — real GTIN + label-verified entities. NO fabricated
     aggregateRating/reviews; NO unverified certification properties;
     NO offer (no public AED price yet — an Offer without a price is invalid
     for rich results).
   • FaqJsonLd — from the corrected FAQ content.
   • RecipeJsonLd — from our own recipe records.
   • BreadcrumbJsonLd — per page.
   ════════════════════════════════════════════════════════════════════════════ */

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }) }}
    />
  )
}

export function ProductJsonLd({ product }: { product: Product }) {
  return (
    <Script
      data={{
        '@type': 'Product',
        '@id': `${SITE_URL}/products/${product.slug}#product`,
        name: `${product.stylized} ${product.line}`,
        alternateName: [product.stylized, product.name],
        sku: product.sku,
        gtin13: product.gtin,
        brand: { '@type': 'Brand', '@id': ORG_ID, name: 'Idukki Gold' },
        manufacturer: {
          '@type': 'Organization',
          name: ENTITIES.manufacturer.name,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Malappuram',
            addressRegion: 'Kerala',
            addressCountry: 'IN',
          },
        },
        category: 'Food / Spices / Curry Base',
        description: `${product.description} ${product.allergenStatement}`,
        image: [`${SITE_URL}${product.image}`],
        weight: { '@type': 'QuantitativeValue', value: 100, unitCode: 'GRM' },
        countryOfOrigin: { '@type': 'Country', name: 'India' },
        additionalProperty: [
          // Label-verified facts only (printed on pack).
          { '@type': 'PropertyValue', name: 'Vegetarian (green-dot mark)', value: 'Yes' },
          { '@type': 'PropertyValue', name: 'Added Sugar', value: '0 g per 100 g (per pack label)' },
          { '@type': 'PropertyValue', name: 'Shelf Life', value: 'Best before 6 months from packing' },
          { '@type': 'PropertyValue', name: 'Net Weight', value: '100 g' },
        ],
        // Ordering is via WhatsApp; price is confirmed on enquiry, so no Offer
        // node is emitted (schema.org Offers require a price to be valid).
        potentialAction: {
          '@type': 'CommunicateAction',
          name: 'Order on WhatsApp',
          target: `https://wa.me/971501124413`,
        },
        seller: { '@id': LOCAL_ID },
      }}
    />
  )
}

export function FaqJsonLd() {
  return (
    <Script
      data={{
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          '@id': `${SITE_URL}/products/roasticoco#${faq.id}`,
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }}
    />
  )
}

export function RecipeJsonLd({ recipe }: { recipe: Recipe }) {
  return (
    <Script
      data={{
        '@type': 'Recipe',
        '@id': `${SITE_URL}/recipes/${recipe.id}#recipe`,
        name: recipe.title,
        description: recipe.description,
        image: [recipe.image, recipe.imageSecondary]
          .filter((p): p is string => Boolean(p))
          .map((p) => `${SITE_URL}${p}`),
        author: { '@id': ORG_ID },
        recipeCategory: recipe.category,
        recipeCuisine: 'Kerala, South Indian',
        prepTime: recipe.prepISO,
        cookTime: recipe.cookISO,
        recipeYield: `${recipe.servings} servings`,
        keywords: recipe.tags.join(', '),
        recipeIngredient: recipe.ingredients,
        recipeInstructions: recipe.steps.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          text: step,
        })),
      }}
    />
  )
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  return (
    <Script
      data={{
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: `${SITE_URL}${item.href}`,
        })),
      }}
    />
  )
}
