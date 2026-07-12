/* ════════════════════════════════════════════════════════════════════════════
   content/products.ts — Product catalogue (data-driven, scalable)
   ────────────────────────────────────────────────────────────────────────────
   Every product is a typed record. Adding a future product = add a record
   here + it appears in /products and gets /products/[slug] automatically.

   CLAIM SAFETY: `claims` entries render ONLY when verified === true.
   Nutrition is transcribed from the printed pack panel (LABEL-01) [H];
   the panel is headed "approximate composition per 100 g".
   ════════════════════════════════════════════════════════════════════════════ */

export interface ProductClaim {
  label: string
  verified: boolean
  source?: string
}

export interface NutritionRow {
  label: string
  per100g: string
  dv?: string // % daily value as printed
  indent?: boolean
}

export interface Product {
  slug: string
  name: string
  stylized: string
  line: string
  positioning: string
  sku: string
  gtin: string
  netWeight: string
  shortDescription: string
  description: string
  image: string
  imageAlt: string
  featured: boolean
  available: boolean
  keyBenefits: string[]
  ingredients: string[]
  allergenStatement: string
  usage: { dose: string; method: string; dishes: string[] }
  storage: string
  shelfLife: string
  origin: string
  vegetarian: boolean
  claims: ProductClaim[]
  nutrition: {
    /** true = figures match the printed pack panel (LABEL-01) */
    labelVerified: boolean
    basisNote: string
    rows: NutritionRow[]
  }
  seo: { title: string; description: string }
}

export const ROASTICOCO: Product = {
  slug: 'roasticoco',
  name: 'Roasticoco',
  stylized: 'ROASTICOCO',
  line: 'Premium Roasted Coconut Powder',
  positioning: "UAE's first roasted and spiced coconut powder",
  sku: 'RCOCO-100G',
  gtin: '6299326796016', // printed on pack [H]
  netWeight: '100 g',
  shortDescription:
    'A complete Kerala curry base in one ingredient — coconut slow-roasted with eight roasted spices.',
  description:
    'Roasticoco takes coconut, slow-roasts it to a deep amber, and blends it with eight roasted spices the way a Kerala kitchen would. One spoon replaces a tray of separately roasted aromatics — the body, the warmth, and the finish of a home-cooked curry, ready in seconds.',
  image: '/images/roasticoco-pack.png',
  imageAlt: 'ROASTICOCO Premium Roasted Coconut Powder — 100 g resealable pack by Idukki Gold',
  featured: true,
  available: true,
  keyBenefits: [
    'Complete curry base in one ingredient',
    '9 natural Kerala ingredients',
    'Zero added sugar (per pack label)',
    'Vegetarian — green-dot marked',
  ],
  ingredients: [
    'Roasted coconut',
    'Split chickpeas',
    'Shallots',
    'Fennel seeds',
    'Fenugreek',
    'Turmeric',
    'Dry red chili',
    'Garlic',
    'Curry leaves',
  ],
  allergenStatement: 'Contains Coconut (Tree Nut) and Chickpea (Legume).',
  usage: {
    dose: '1–2 tablespoons per curry',
    method:
      'Stir into the curry near the end of cooking. Optional: dry-roast for ~30 seconds first to bloom the aromatics.',
    dishes: ['Chicken curry', 'Mutton curry', 'Beef curry', 'Egg roast', 'Vegetable curry', 'Biryani'],
  },
  storage: 'Reseal airtight after use. Store in a cool, dry place.',
  shelfLife: 'Best before 6 months from packing',
  origin: 'India (Kerala)',
  vegetarian: true, // green-dot mark printed on pack [H]
  claims: [
    // Verified — safe to display (source on file / printed on pack)
    { label: '9 natural ingredients', verified: true, source: 'Pack ingredient list (LABEL-01)' },
    { label: 'Zero added sugar', verified: true, source: 'Pack nutrition panel (LABEL-01)' },
    { label: 'Vegetarian (green dot)', verified: true, source: 'Pack veg mark (LABEL-01)' },
    { label: 'Made in an FSSAI-licensed facility', verified: true, source: 'FSSAI licence no. printed on pack' },
    // NOT verified — never rendered until a certificate is on file
    { label: 'Halal certified', verified: false, source: 'Awaiting certificate' },
    { label: 'ESMA / UAE certified', verified: false, source: 'Awaiting registration reference' },
    { label: '100% organic', verified: false, source: 'No certificate on file' },
  ],
  nutrition: {
    labelVerified: true,
    basisNote:
      'Transcribed from the printed pack panel (“approximate composition per 100 g”). Serving size 100 g, servings per pack 1. %DV against a 2,000-kcal daily diet, as printed.',
    rows: [
      { label: 'Energy (Calories)', per100g: '551.55 kcal' },
      { label: 'Total Fat', per100g: '35.39 g', dv: '45%' },
      { label: 'Saturated Fat', per100g: '25.77 g', dv: '129%', indent: true },
      { label: 'Trans Fat', per100g: '0 g', indent: true },
      { label: 'Cholesterol', per100g: '0 mg', dv: '0%' },
      { label: 'Sodium', per100g: '34.21 mg', dv: '1%' },
      { label: 'Carbohydrates', per100g: '41.74 g', dv: '15%' },
      { label: 'Dietary Fibre', per100g: '17.82 g', dv: '64%', indent: true },
      { label: 'Total Sugars', per100g: '4.50 g', indent: true },
      { label: 'Added Sugars', per100g: '0.00 g', dv: '0%', indent: true },
      { label: 'Protein', per100g: '16.51 g', dv: '33%' },
    ],
  },
  seo: {
    title: 'ROASTICOCO — Premium Roasted Coconut Powder',
    description:
      "UAE's first roasted & spiced coconut powder by Idukki Gold. Nine natural Kerala ingredients, zero added sugar, vegetarian. A complete curry base in one spoon. Free UAE delivery — order on WhatsApp.",
  },
}

/** Ordered catalogue. Future products: add the record and it ships. */
export const PRODUCTS: Product[] = [ROASTICOCO]

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured)

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

/** Only claims that have a source on file — the ONLY claims the UI may render. */
export function verifiedClaims(product: Product): ProductClaim[] {
  return product.claims.filter((c) => c.verified)
}
