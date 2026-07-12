import { SITE_URL, COMPANY, CONTACT, SOCIALS, ENTITIES } from '@/content/company'

/* ════════════════════════════════════════════════════════════════════════════
   SchemaMarkup — SITE-WIDE JSON-LD (rendered once, in the root layout)
   ────────────────────────────────────────────────────────────────────────────
   Company-first architecture: the site-wide graph identifies the COMPANY
   (Organization + WebSite + LocalBusiness). Product, FAQ, Recipe, and
   Breadcrumb schema live on their own pages (components/seo/JsonLd.tsx).

   CLAIM SAFETY — hard rules for this file:
   • No certification is asserted without a document on file.
   • No aggregateRating / review is ever fabricated. Ratings appear only
     when real, verifiable reviews exist.
   ════════════════════════════════════════════════════════════════════════════ */

export const ORG_ID = `${SITE_URL}/#organization`
export const SITE_ID = `${SITE_URL}/#website`
export const LOCAL_ID = `${SITE_URL}/#localbusiness`

export default function SchemaMarkup() {
  const graph = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: COMPANY.name,
      alternateName: [COMPANY.displayName, 'idukkigold.ae'],
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/idukkigold-logo.png`,
      },
      image: `${SITE_URL}/og-image.jpg`,
      description: COMPANY.essence,
      address: {
        '@type': 'PostalAddress',
        addressLocality: COMPANY.location.city,
        addressCountry: COMPANY.location.country,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: CONTACT.phone.replace(/\s/g, ''),
          email: CONTACT.email,
          contactType: 'customer service',
          availableLanguage: ['en', 'ar', 'ml'],
          areaServed: 'AE',
        },
      ],
      sameAs: [SOCIALS.instagram, SOCIALS.facebook, SOCIALS.tiktok, SOCIALS.youtube, CONTACT.linktree],
      knowsAbout: ['Kerala food products', 'Roasted coconut powder', 'Indian curry bases', 'UAE food retail'],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: SITE_URL,
      name: `${COMPANY.displayName} — Authentic Kerala Food Products`,
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-AE',
    },
    {
      '@type': ['LocalBusiness', 'Store'],
      '@id': LOCAL_ID,
      name: COMPANY.displayName,
      image: `${SITE_URL}/og-image.jpg`,
      url: SITE_URL,
      telephone: CONTACT.phone.replace(/\s/g, ''),
      email: CONTACT.email,
      priceRange: 'AED',
      address: {
        '@type': 'PostalAddress',
        addressLocality: COMPANY.location.city,
        addressCountry: COMPANY.location.country,
      },
      areaServed: [{ '@type': 'Country', name: COMPANY.location.countryName }],
      parentOrganization: { '@id': ORG_ID },
    },
  ]

  const jsonLd = { '@context': 'https://schema.org', '@graph': graph }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

/* Re-export entity data for pages that render entity lines (footer, about). */
export { ENTITIES }
