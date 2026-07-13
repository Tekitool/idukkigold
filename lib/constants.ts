/* ════════════════════════════════════════════════════════════════════════════
   lib/constants.ts — Data hub for section components
   ────────────────────────────────────────────────────────────────────────────
   Canonical data lives in /content (company.ts, products.ts, recipes.ts).
   This file re-exports it and holds presentation-level datasets (ingredient
   cards, FAQ copy, benefit cards).

   FACTS: nutrition + entities + GTIN + shelf life transcribed from the
   printed pack (LABEL-01). Certifications without a document on file
   (Halal, ESMA, organic) are NEVER asserted here — see content/products.ts
   claim registry.
   ════════════════════════════════════════════════════════════════════════════ */

export {
  COMPANY,
  CONTACT,
  SOCIALS,
  ENTITIES,
  COMMERCE,
  VALUES,
  SITE_URL,
  whatsappLink,
  WHATSAPP_ORDER_URL,
} from '@/content/company'
export { PRODUCTS, FEATURED_PRODUCTS, ROASTICOCO, getProduct, verifiedClaims } from '@/content/products'
export type { Product, ProductClaim } from '@/content/products'
export { RECIPES, FEATURED_RECIPES, getRecipe } from '@/content/recipes'
export type { Recipe } from '@/content/recipes'

import { CONTACT, WHATSAPP_ORDER_URL } from '@/content/company'

/* ── Legacy-compatible contact exports (single source: content/company) ─── */
export const WHATSAPP_URL = WHATSAPP_ORDER_URL
export const WHATSAPP_NUMBER = CONTACT.phone.replace(/\s/g, '') // +971501124413
export const EMAIL = CONTACT.email

/* ── INGREDIENTS (presentation data for IngredientCinema) ─────────────────
   The 9-ingredient list is printed on pack [H]. Flavour notes are sensory
   descriptions, not measurable claims.
   Photography (per ingredient, in /images/ingredients/):
   • imageBowl   — card FRONT: wooden bowl heaped with the ingredient,
                   4:5 portrait (1200×1500), e.g. roasted-coconut-bowl.webp
   • imageDetail — card BACK:  clean close-up on pure white, square
                   (1200×1200), e.g. roasted-coconut-closeup.webp
   Until both land, the front falls back to the gradient placeholder and
   the back stays text-only. */
export interface Ingredient {
  id: number
  name: string
  nameAr: string
  origin: string
  flavorNote: string
  emoji: string
  color: string
  image: string
  /** Front-face bowl photo (4:5) — overrides `image` when present. */
  imageBowl?: string
  /** Back-face close-up on white (square). */
  imageDetail?: string
  description: string
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: 1,
    name: 'Roasted Coconut',
    nameAr: 'جوز هند محمص',
    origin: 'Kerala, India',
    flavorNote: 'Nutty, rich, deeply golden',
    emoji: '🥥',
    color: '#8B4513',
    image: '/images/ph/ingredient-1.svg',
    imageBowl: '/images/ingredients/01-roastedcoconut.webp',
    imageDetail: '/images/ingredients/01-roastedcoconu-close.webp',
    description:
      'The soul of ROASTICOCO. Coconut slow-roasted to a deep golden brown, unlocking complex nutty aromatics that no fresh coconut can replicate.',
  },
  {
    id: 2,
    name: 'Split Chickpea',
    nameAr: 'حمص مقسم',
    origin: 'India',
    flavorNote: 'Earthy, binding, subtly sweet',
    emoji: '🫘',
    color: '#D4A853',
    image: '/images/ph/ingredient-2.svg',
    imageBowl: '/images/ingredients/02-chickpea.webp',
    imageDetail: '/images/ingredients/02-chickpea-close.webp',
    description:
      'Creates the perfect body and texture. Roasted chana dal adds an earthy depth and acts as a natural thickening agent for velvety curries.',
  },
  {
    id: 3,
    name: 'Shallots',
    nameAr: 'كراث',
    origin: 'India',
    flavorNote: 'Sweet, caramelized, aromatic',
    emoji: '🧅',
    color: '#C47A3A',
    image: '/images/ph/ingredient-3.svg',
    imageBowl: '/images/ingredients/03-Shallots.webp',
    imageDetail: '/images/ingredients/03-Shallots-close.webp',
    description:
      'Small shallots roasted before blending. They add a sweetness that balances the heat and builds the authentic South Indian curry base.',
  },
  {
    id: 4,
    name: 'Fennel Seeds',
    nameAr: 'بذور الشمر',
    origin: 'India',
    flavorNote: 'Anise-like, aromatic, cooling',
    emoji: '🌿',
    color: '#4A7C59',
    image: '/images/ph/ingredient-4.svg',
    imageBowl: '/images/ingredients/04-Fennelseed.webp',
    imageDetail: '/images/ingredients/04-Fennelseed-close.webp',
    description:
      'The aromatic bridge. Fennel seeds add a subtle sweetness and help all nine flavors harmonize into a single, cohesive blend.',
  },
  {
    id: 5,
    name: 'Fenugreek',
    nameAr: 'حلبة',
    origin: 'India',
    flavorNote: 'Bitter, warming, deeply savory',
    emoji: '🌱',
    color: '#6B8E23',
    image: '/images/ph/ingredient-5.svg',
    imageBowl: '/images/ingredients/05-Fenugreek.webp',
    imageDetail: '/images/ingredients/05-Fenugreek-close.webp',
    description:
      'The secret of traditional Kerala cooking. A pinch of fenugreek adds a warming bitterness that makes curries taste slow-cooked for hours.',
  },
  {
    id: 6,
    name: 'Turmeric',
    nameAr: 'مسحوق الكركم',
    origin: 'India',
    flavorNote: 'Earthy, golden, mildly peppery',
    emoji: '🟡',
    color: '#E8A020',
    image: '/images/ph/ingredient-6.svg',
    imageBowl: '/images/ingredients/06-Turmeric.webp',
    imageDetail: '/images/ingredients/06-Turmeric-close.webp',
    description:
      'Turmeric gives ROASTICOCO its warm golden hue and the earthy backbone every Kerala curry is built on.',
  },
  {
    id: 7,
    name: 'Dry Red Chilli',
    nameAr: 'فلفل أحمر مجفف',
    origin: 'India',
    flavorNote: 'Bold, smoky, measured heat',
    emoji: '🌶️',
    color: '#C41E3A',
    image: '/images/ph/ingredient-7.svg',
    imageBowl: '/images/ingredients/07-Redchilli.webp',
    imageDetail: '/images/ingredients/07-Redchilli-close.webp',
    description:
      'Dried red chillies bring deep colour and smoky warmth — carefully balanced so ROASTICOCO delivers heat without overwhelming spice.',
  },
  {
    id: 8,
    name: 'Garlic',
    nameAr: 'ثوم',
    origin: 'India',
    flavorNote: 'Pungent, savory, foundational',
    emoji: '🧄',
    color: '#B5622A',
    image: '/images/ph/ingredient-8.svg',
    imageBowl: '/images/ingredients/08-Garlic.webp',
    imageDetail: '/images/ingredients/08-Garlic-close.webp',
    description:
      'The backbone of all great curries. Roasted garlic concentrates its savory depth, creating a rich umami foundation.',
  },
  {
    id: 9,
    name: 'Curry Leaves',
    nameAr: 'أوراق الكاري',
    origin: 'Kerala, India',
    flavorNote: 'Citrusy, herbal, distinctly Kerala',
    emoji: '🍃',
    color: '#228B22',
    image: '/images/ph/ingredient-9.svg',
    imageBowl: '/images/ingredients/09-CurryLeaves.webp',
    imageDetail: '/images/ingredients/09-CurryLeaves-close.webp',
    description:
      "The unmistakable signature of Kerala cooking. Curry leaves, dried and roasted, release a citrusy herbal fragrance that's impossible to replicate.",
  },
] as const

/* ── NUTRITION — per printed pack panel (LABEL-01) [H] ────────────────────
   Panel heading: "Approximate composition per 100 g". Serving size 100 g,
   servings per pack 1. The per-tablespoon column is DERIVED from the printed
   per-100 g values (1 tbsp ≈ 10 g) and must always be labelled as derived. */
export const NUTRITION = {
  basisNote:
    'Per printed pack panel — “approximate composition per 100 g”. Per-tablespoon values derived from label values (1 tbsp ≈ 10 g).',
  per100g: {
    calories: 551.55,
    totalFat: 35.39,
    saturatedFat: 25.77,
    transFat: 0,
    cholesterol: 0,
    sodium: 34.21,
    carbohydrates: 41.74,
    dietaryFiber: 17.82,
    totalSugars: 4.5,
    addedSugars: 0,
    protein: 16.51,
  },
  perTbsp: {
    calories: 55.16,
    totalFat: 3.54,
    saturatedFat: 2.58,
    transFat: 0,
    cholesterol: 0,
    sodium: 3.42,
    carbohydrates: 4.17,
    dietaryFiber: 1.78,
    totalSugars: 0.45,
    addedSugars: 0,
    protein: 1.65,
  },
} as const

/* ── FAQs — every answer restricted to verifiable facts ───────────────────
   Sources: pack label (LABEL-01), content/products.ts, content/company.ts. */
export const FAQS = [
  {
    id: 'faq-1',
    question: 'What exactly is ROASTICOCO?',
    questionAr: 'ما هو روستيكوكو بالضبط؟',
    answer:
      "ROASTICOCO is UAE's first roasted and spiced coconut powder, made with nine natural ingredients from Kerala, India: roasted coconut, split chickpeas, shallots, fennel seeds, fenugreek, turmeric, dry red chili, garlic, and curry leaves — all roasted and blended into a fine, fragrant powder. You simply add one to two tablespoons to any meat, egg, or vegetable curry and it delivers authentic Kerala flavor without any grinding or prep work.",
    category: 'product',
  },
  {
    id: 'faq-2',
    question: 'How much ROASTICOCO should I use per dish?',
    questionAr: 'كم يجب أن أستخدم من روستيكوكو لكل طبق؟',
    answer:
      'For most curries serving three to four people, one to two tablespoons of ROASTICOCO is perfect. Use a heaping spoonful for more intense flavor, or a level spoon for a subtler coconut note. We recommend starting with one tablespoon, tasting your dish, and adding more to your preference. There are no rules — follow your senses.',
    category: 'usage',
  },
  {
    id: 'faq-3',
    question: 'Is ROASTICOCO vegetarian?',
    questionAr: 'هل روستيكوكو نباتي؟',
    answer:
      'Yes. ROASTICOCO carries the vegetarian green-dot mark on the pack and contains no animal-derived ingredients — it is made entirely from coconut, lentils, vegetables, and spices. It is manufactured in an FSSAI-licensed facility in Kerala, India, with the licence number printed on every pack.',
    category: 'product',
  },
  {
    id: 'faq-4',
    question: 'Which dishes can I cook with ROASTICOCO?',
    questionAr: 'ما الأطباق التي يمكنني طهيها مع روستيكوكو؟',
    answer:
      "ROASTICOCO works beautifully in virtually any curry-based dish. It's perfect for chicken, mutton, and beef curries, Kerala-style egg roast, vegetable stews and curries, and as a biryani masala base. You can also sprinkle it over dishes as a finishing spice for extra aroma. The possibilities really are infinite.",
    category: 'usage',
  },
  {
    id: 'faq-5',
    question: 'How long does ROASTICOCO last, and how should I store it?',
    questionAr: 'كم من الوقت يدوم روستيكوكو وكيف أخزنه؟',
    answer:
      'ROASTICOCO is best before six months from the packing date printed on your pack. After opening, reseal the pouch airtight and store it in a cool, dry place away from direct sunlight and moisture. No refrigeration needed.',
    category: 'storage',
  },
  {
    id: 'faq-6',
    question: 'Does ROASTICOCO contain any allergens?',
    questionAr: 'هل يحتوي روستيكوكو على أي مواد مسببة للحساسية؟',
    answer:
      'ROASTICOCO contains coconut (classified as a tree nut by some food authorities) and chickpeas (a legume) — this allergen statement is printed on the pack. People with tree nut allergies or legume sensitivities should consult their doctor before consuming. The full ingredient list is: roasted coconut, split chickpeas, shallots, fennel seeds, fenugreek, turmeric, dry red chili, garlic, and curry leaves.',
    category: 'health',
  },
  {
    id: 'faq-7',
    question: 'Does ROASTICOCO contain added sugar or preservatives?',
    questionAr: 'هل يحتوي روستيكوكو على سكر مضاف أو مواد حافظة؟',
    answer:
      'The nutrition panel printed on the pack declares zero added sugar (0.00 g per 100 g). The ingredient list contains only the nine natural ingredients — coconut, split chickpeas, shallots, fennel, fenugreek, turmeric, red chili, garlic, and curry leaves — and nothing else.',
    category: 'health',
  },
  {
    id: 'faq-8',
    question: 'Where can I buy ROASTICOCO in the UAE?',
    questionAr: 'أين يمكنني شراء روستيكوكو في الإمارات؟',
    answer:
      'You can order ROASTICOCO directly on WhatsApp at +971 50 112 4413. We deliver free across all UAE emirates — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain. WhatsApp ordering is the fastest way to get ROASTICOCO to your door.',
    category: 'ordering',
  },
  {
    id: 'faq-9',
    question: 'How quickly will I receive my order?',
    questionAr: 'متى سأستلم طلبي؟',
    answer:
      'Delivery is free across the UAE. When you order on WhatsApp at +971 50 112 4413, we confirm your order details and the exact delivery window for your emirate right away.',
    category: 'ordering',
  },
  {
    id: 'faq-10',
    question: 'Is ROASTICOCO different from regular coconut powder?',
    questionAr: 'هل روستيكوكو مختلف عن مسحوق جوز الهند العادي؟',
    answer:
      'Yes, significantly. Regular coconut powder is simply dried and ground coconut — it adds coconut flavor but no spice complexity. ROASTICOCO is a complete curry base where the coconut is first slow-roasted to develop deep nutty flavors, then blended with eight other roasted spices. It is a complete curry solution in one ingredient, not just a coconut supplement.',
    category: 'product',
  },
  {
    id: 'faq-11',
    question: 'Who makes ROASTICOCO?',
    questionAr: 'من يصنع روستيكوكو؟',
    answer:
      'ROASTICOCO is made in high-tech, high-quality manufacturing units in Kerala, India — every batch produced in an FSSAI-licensed facility, with the licence number printed on the pack. It is exported by The Surya Legacy Ventures, Trivandrum, and imported and distributed in the UAE by SBRP International Trading LLC, Dubai, under the Idukki Gold brand — bringing authentic Kerala food products to the UAE market.',
    category: 'company',
  },
] as const

/* ── BENEFITS (WhyChoose cards) — verifiable angles only ─────────────────── */
export const BENEFITS = [
  {
    icon: '⚡',
    title: 'Zero Effort',
    titleAr: 'صفر جهد',
    description:
      'Ready to use straight from the pack. No grinding, no measuring individual spices, no prep. Just one spoonful and your curry is transformed.',
    stat: '1–2 tbsp',
    statLabel: 'is all it takes',
  },
  {
    icon: '🏆',
    title: "UAE's First",
    titleAr: 'الأول في الإمارات',
    description:
      'ROASTICOCO is the first roasted and spiced coconut powder launched in the UAE market — a genuinely new product category.',
    stat: '#1',
    statLabel: 'of its kind in UAE',
  },
  {
    icon: '🌿',
    title: '9 Natural Ingredients',
    titleAr: 'مكونات طبيعية',
    description:
      'Nine whole ingredients, printed on the label — coconut, lentils, vegetables, and spices. What you see on the pack is exactly what’s inside.',
    stat: '9',
    statLabel: 'ingredients, nothing else',
  },
  {
    icon: '🍯',
    title: 'Zero Added Sugar',
    titleAr: 'بدون سكر مضاف',
    description:
      'The nutrition panel on every pack declares 0.00 g added sugar — the gentle sweetness comes from the coconut itself.',
    stat: '0 g',
    statLabel: 'added sugar (per label)',
  },
  {
    icon: '🍛',
    title: 'Infinitely Versatile',
    titleAr: 'متعدد الاستخدامات',
    description:
      'Chicken, mutton, beef, egg, vegetables, biryani — ROASTICOCO enhances them all. One pack, endless possibilities across every meal.',
    stat: '6+',
    statLabel: 'dish types',
  },
  {
    icon: '🌴',
    title: 'Authentic Kerala Craft',
    titleAr: 'حرفة كيرالا الأصيلة',
    description:
      'Manufactured in Kerala, India in an FSSAI-licensed facility, exported from Trivandrum, and distributed in Dubai — the licence numbers are printed on every pack.',
    stat: 'IN → AE',
    statLabel: 'Kerala to your kitchen',
  },
] as const
