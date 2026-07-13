/* ════════════════════════════════════════════════════════════════════════════
   content/company.ts — Canonical company & brand data (single source of truth)
   ────────────────────────────────────────────────────────────────────────────
   Idukki Gold UAE is the COMPANY and master brand. Roasticoco is its first
   flagship product — never a synonym for the company.

   Contact + socials verified against the official links hub
   (https://linktr.ee/idukkigold.ae) on 2026-07-12.
   Exporter/importer verified against pack artwork LABEL-01 [H]; the
   manufacturing entity is intentionally generic (see ENTITIES policy note).
   ════════════════════════════════════════════════════════════════════════════ */

/* www is the primary host in production (apex 308-redirects to it) —
   canonicals, OG URLs, JSON-LD @ids, and the sitemap must all match it. */
export const SITE_URL = 'https://www.idukkigold.ae'

export const COMPANY = {
  name: 'Idukki Gold',
  displayName: 'Idukki Gold UAE',
  domain: 'idukkigold.ae',
  tagline: 'Crafted from Nature, Roasted for Flavor.',
  subTagline: 'One Blend, Infinite Possibilities.',
  essence:
    'Idukki Gold brings authentic Kerala food products to the UAE — crafted from natural ingredients, roasted with care, and delivered to your door.',
  location: { city: 'Dubai', country: 'AE', countryName: 'United Arab Emirates' },
} as const

/* ── Contact (canonical — official links hub, 2026) ─────────────────────── */
export const CONTACT = {
  phone: '+971 50 112 4413',
  phoneHref: 'tel:+971501124413',
  whatsappNumber: '971501124413',
  whatsappDisplay: '+971 50 112 4413',
  email: 'info@idukkigold.ae',
  linktree: 'https://linktr.ee/idukkigold.ae',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_ORDER_URL = whatsappLink(
  'Hi, I would like to order ROASTICOCO. Please share the price and delivery details.'
)

/* ── Social (official URLs from the company links hub) ──────────────────── */
export const SOCIALS = {
  instagram: 'https://www.instagram.com/idukkigold.ae/',
  facebook: 'https://www.facebook.com/profile.php?id=61587472732769',
  tiktok: 'https://www.tiktok.com/@idukkigoldae',
  youtube: 'https://www.youtube.com/channel/UC8V3CXB86DM5ilFoUFDXJGA',
  snapchat: 'https://snapchat.com/t/PwHfaH9Z',
} as const

/* ── Legal entities ──────────────────────────────────────────────────────
   OWNER POLICY (permanent): Idukki Gold works with multiple manufacturing
   partners. NEVER name a manufacturing company, its address, or its FSSAI
   licence number anywhere on the site. Manufacturing is always described
   generically: "high-tech, high-quality manufacturing units in Kerala,
   India". Exporter and importer remain as printed on pack LABEL-01 [H]. */
export const ENTITIES = {
  brand: { name: 'Idukki Gold', role: 'Brand', location: 'UAE' },
  manufacturer: {
    name: 'High-tech manufacturing units',
    role: 'Manufactured at',
    location: 'Kerala, India',
  },
  exporter: {
    name: 'The Surya Legacy Ventures',
    role: 'Exported by',
    location: 'Trivandrum, Kerala, India',
    fssai: '11325999000604',
  },
  importer: {
    name: 'SBRP International Trading LLC',
    role: 'Imported & distributed by',
    location: 'Dubai, United Arab Emirates',
  },
} as const

/* ── Commerce model ─────────────────────────────────────────────────────── */
export const COMMERCE = {
  model: 'WhatsApp-led direct ordering',
  delivery: 'Free delivery across the UAE',
  deliveryDetail:
    'Free delivery across all seven emirates. Delivery timing is confirmed on WhatsApp when you order.',
} as const

/* ── Company values (brand pillars — used on Home + About) ──────────────── */
export const VALUES = [
  {
    icon: 'leaf',
    title: 'Natural Ingredients',
    body: 'Whole, recognisable ingredients — coconut and spices you can read on the label. Nothing you can’t pronounce.',
  },
  {
    icon: 'award',
    title: 'Kerala Craftsmanship',
    body: 'Rooted in Kerala’s roasting-and-blending tradition: slow-roasted, carefully balanced, made the way home kitchens taught us.',
  },
  {
    icon: 'shield-check',
    title: 'Honest Quality',
    body: 'Made in an FSSAI-licensed facility in Kerala, with the licence number printed on every pack. What we claim, we can show.',
  },
  {
    icon: 'truck',
    title: 'Made for the UAE',
    body: 'Imported and distributed in Dubai, delivered free across the Emirates, with WhatsApp-fast service in your language.',
  },
] as const
