/* ════════════════════════════════════════════════════════════════════════════
   content/recipes.ts — Recipe library (standalone content category)
   ────────────────────────────────────────────────────────────────────────────
   Recipes are data: each record powers /recipes/[slug], the /recipes hub,
   preview sections, and Recipe JSON-LD. Each recipe links to the product(s)
   it uses via `productSlug`. Images are local placeholders until real
   photography lands (swap the `image` path only).
   ════════════════════════════════════════════════════════════════════════════ */

export interface Recipe {
  id: string
  title: string
  titleAr: string
  category: 'Poultry' | 'Meat' | 'Fish' | 'Egg' | 'Vegetarian'
  prepTime: string
  cookTime: string
  prepISO: string
  cookISO: string
  servings: number
  difficulty: 'Easy' | 'Medium'
  roasticocoAmount: string
  productSlug: string
  description: string
  image: string
  /** Optional second photo (wide serving/plated shot) shown mid-page on the
      recipe page — falls back to `image` until real photography lands. */
  imageSecondary?: string
  /** Optional square PNG/WebP cutout of the dish on a transparent background.
      When present, the recipe page switches to the floating-dish hero layout
      (text + dish side by side) instead of the boxed photo. ~1600×1600. */
  imageCutout?: string
  ingredients: string[]
  steps: string[]
  tip: string
  tags: string[]
  featured: boolean
}

export const RECIPES: Recipe[] = [
  {
    id: 'kerala-chicken-curry',
    title: 'Kerala Chicken Curry',
    titleAr: 'كاري دجاج كيرالا',
    category: 'Poultry',
    prepTime: '15 min',
    cookTime: '35 min',
    prepISO: 'PT15M',
    cookISO: 'PT35M',
    servings: 4,
    difficulty: 'Easy',
    roasticocoAmount: '2 tablespoons',
    productSlug: 'roasticoco',
    description:
      'The iconic Kerala chicken curry — rich, coconut-forward, deeply spiced. ROASTICOCO replaces an hour of grinding fresh masala.',
    image: '/images/recipes/kerala-chicken-curry-banner.webp',
    imageCutout: '/images/recipes/kerala-chicken-curry-cutout-v2.webp',
    ingredients: [
      '800g chicken, curry-cut',
      '2 tbsp ROASTICOCO',
      '2 onions, sliced fine',
      '3 tomatoes, chopped',
      '1 cup coconut milk',
      '1 tsp kashmiri chili powder',
      'Salt to taste',
      '3 tbsp coconut oil',
      'Fresh curry leaves',
    ],
    steps: [
      "Heat coconut oil in a heavy-bottomed pan. Add sliced onions and cook until deeply golden — about 15 minutes. Don't rush this.",
      'Add tomatoes and cook until they break down into a thick paste, about 8 minutes.',
      "Add ROASTICOCO and kashmiri chili. Stir constantly for 60 seconds — you'll smell the coconut bloom. This is the moment everything transforms.",
      'Add chicken pieces, coating each piece in the masala. Sear for 4 minutes on high heat.',
      'Pour in coconut milk, reduce heat to low, cover and simmer for 20 minutes until chicken is perfectly tender.',
      'Finish with fresh curry leaves. Let rest 5 minutes before serving. Serve with Kerala parotta or rice.',
    ],
    tip: 'The secret is step 3 — roasting ROASTICOCO in the oil for 60 seconds before adding chicken. This unlocks an aroma that no other spice blend can match.',
    tags: ['chicken', 'kerala', 'curry', 'coconut'],
    featured: true,
  },
  {
    id: 'mutton-curry',
    title: 'Slow-Cooked Mutton Curry',
    titleAr: 'كاري لحم خروف مطبوخ ببطء',
    category: 'Meat',
    prepTime: '20 min',
    cookTime: '60 min',
    prepISO: 'PT20M',
    cookISO: 'PT1H',
    servings: 4,
    difficulty: 'Medium',
    roasticocoAmount: '2.5 tablespoons',
    productSlug: 'roasticoco',
    description:
      'The Sunday curry of Kerala homes. Rich, deeply spiced mutton that falls off the bone. ROASTICOCO brings depth that normally takes hours to develop.',
    image: '/images/recipes/Slow-Cooked-Mutton-Curry.webp',
    imageCutout: '/images/recipes/Slow-Cooked-Mutton-Curry-cutout.webp',
    ingredients: [
      '750g mutton, bone-in',
      '2.5 tbsp ROASTICOCO',
      '3 onions, sliced',
      '4 tomatoes',
      '1.5 cups water',
      '2 tsp garam masala',
      '3 tbsp ghee',
      'Whole spices: cardamom, cloves, cinnamon',
    ],
    steps: [
      'Heat ghee in a pressure cooker. Add whole spices — cardamom, cloves, cinnamon — and let them sizzle for 30 seconds.',
      'Add onions and cook on medium until caramelized and deep golden, about 20 minutes.',
      'Add ROASTICOCO and cook, stirring, for 90 seconds until fragrant and slightly darker.',
      'Add mutton and sear on high heat for 5 minutes. Every surface should be golden.',
      'Add tomatoes, garam masala, salt, and water. Pressure cook for 25–30 minutes.',
      'Release pressure naturally. The gravy should be thick and coating the meat. If too thin, reduce on high for 5 minutes.',
    ],
    tip: "Use bone-in mutton — the marrow enriches the curry in a way boneless never can. ROASTICOCO's roasted coconut absorbs and redistributes these flavors beautifully.",
    tags: ['mutton', 'meat', 'slow-cooked', 'pressure cooker'],
    featured: true,
  },
  {
    id: 'egg-roast',
    title: 'Kerala Egg Roast',
    titleAr: 'شواء بيض كيرالا',
    category: 'Egg',
    prepTime: '10 min',
    cookTime: '20 min',
    prepISO: 'PT10M',
    cookISO: 'PT20M',
    servings: 3,
    difficulty: 'Easy',
    roasticocoAmount: '1 tablespoon',
    productSlug: 'roasticoco',
    description:
      'The breakfast curry that converts skeptics. Crispy golden eggs in a deeply spiced, slightly caramelized masala. Ready in 30 minutes.',
    image: '/images/recipes/kerala-egg-roast-banner.webp',
    imageCutout: '/images/recipes/kerala-egg-roast-cutout.webp',
    ingredients: [
      '6 eggs, hard boiled',
      '1 tbsp ROASTICOCO',
      '2 onions, sliced',
      '2 tomatoes',
      '1 tsp chili powder',
      '3 tbsp coconut oil',
      'Curry leaves',
    ],
    steps: [
      'Score the boiled eggs with a knife (helps them absorb masala). Fry in hot oil until golden on all sides. Set aside.',
      'In the same oil, add onions and cook until deeply caramelized — dark edges are good here.',
      'Add ROASTICOCO and chili powder. Stir on medium heat for 60 seconds.',
      'Add tomatoes, cook until broken down. Season with salt.',
      'Return eggs to the pan. Coat gently and cook 3 more minutes on low heat.',
      'Finish with fresh curry leaves. The masala should cling to each egg perfectly.',
    ],
    tip: "Frying the boiled eggs first creates a slightly crispy surface that holds the masala beautifully. Don't skip this step.",
    tags: ['eggs', 'breakfast', 'quick', 'easy'],
    featured: true,
  },
  {
    id: 'vegetable-stew',
    title: 'Kerala Vegetable Istew',
    titleAr: 'يخنة خضروات كيرالا',
    category: 'Vegetarian',
    prepTime: '15 min',
    cookTime: '25 min',
    prepISO: 'PT15M',
    cookISO: 'PT25M',
    servings: 4,
    difficulty: 'Easy',
    roasticocoAmount: '1.5 tablespoons',
    productSlug: 'roasticoco',
    description:
      'The mild, coconut-milk vegetable stew traditionally served with appam. Gentle, aromatic, and impossibly comforting.',
    image: '/images/recipes/kerala-vegetable-stew-banner.webp',
    imageCutout: '/images/recipes/kerala-vegetable-stew-cutout.webp',
    ingredients: [
      'Mixed vegetables: potato, carrot, green beans, peas',
      '1.5 tbsp ROASTICOCO',
      '2 cups coconut milk',
      '1 onion, sliced',
      'Green chilies, ginger',
      'Coconut oil',
      'Whole spices',
    ],
    steps: [
      "Heat coconut oil in a wide pan. Add whole spices, onions, green chilies, and ginger. Cook gently until onion softens but doesn't brown.",
      'Add ROASTICOCO and stir for 30 seconds. Unlike other recipes, keep the heat low here — we want aroma, not color.',
      'Add harder vegetables (potato, carrot) first with a splash of water. Cover and cook 8 minutes.',
      'Add remaining vegetables. Pour in coconut milk and bring to a gentle simmer — never boil.',
      'Season with salt. The stew should be ivory-white, aromatic, and gently thickened.',
      'Serve immediately with appam or Kerala white rice.',
    ],
    tip: "The key to istew is restraint. Low heat, no browning, gentle simmer. ROASTICOCO's roasted flavors provide depth without making the stew heavy.",
    tags: ['vegetarian', 'mild', 'appam'],
    featured: false,
  },
  {
    id: 'biryani-base',
    title: 'Coconut Biryani Masala Base',
    titleAr: 'قاعدة مسالة برياني جوز الهند',
    category: 'Meat',
    prepTime: '20 min',
    cookTime: '45 min',
    prepISO: 'PT20M',
    cookISO: 'PT45M',
    servings: 6,
    difficulty: 'Medium',
    roasticocoAmount: '3 tablespoons',
    productSlug: 'roasticoco',
    description:
      'The secret weapon for biryani that tastes like it took all day. ROASTICOCO builds a masala base so rich and complex, your guests will ask for the recipe.',
    image: '/images/recipes/Biriyani_Masala_Banner.webp',
    imageCutout: '/images/recipes/Biriyani_Masala_cutout.webp',
    ingredients: [
      '500g basmati rice, soaked 30 min',
      '800g chicken or mutton',
      '3 tbsp ROASTICOCO',
      '4 onions (3 for base, 1 for crispy topping)',
      '1 cup yogurt',
      'Biryani spices: bay leaf, star anise, mace',
      'Saffron in warm milk',
      'Ghee, mint, coriander',
    ],
    steps: [
      'Fry one sliced onion in ghee until deeply caramelized and crispy. Drain and set aside for garnish.',
      'In the same ghee, cook remaining onions until golden. Add ROASTICOCO and biryani spices. Cook 2 minutes — this is your masala foundation.',
      'Add marinated meat (yogurt, salt, chili) and cook until sealed. Add ½ cup water, cover and cook 80% done.',
      'Meanwhile, boil rice until 70% cooked with whole spices and salt. Drain.',
      'Layer: masala at bottom, rice on top, drizzle saffron milk and ghee, scatter mint and crispy onions.',
      'Seal with foil and lid. Cook on lowest heat (dum) for 25 minutes. The steam does the final work.',
    ],
    tip: 'ROASTICOCO in biryani is unconventional and extraordinary. The roasted coconut adds a nutty depth that makes this biryani unmistakably special.',
    tags: ['biryani', 'rice', 'festive'],
    featured: true,
  },
  {
    id: 'beef-curry',
    title: 'Kerala Beef Curry (Nadan Beef)',
    titleAr: 'كاري لحم بقر كيرالا',
    category: 'Meat',
    prepTime: '20 min',
    cookTime: '50 min',
    prepISO: 'PT20M',
    cookISO: 'PT50M',
    servings: 4,
    difficulty: 'Medium',
    roasticocoAmount: '2 tablespoons',
    productSlug: 'roasticoco',
    description:
      'Nadan beef curry — the pride of Malabar kitchens. Dark, spiced, coconut-rich. The curry that proves slow cooking and great spices are everything.',
    image: '/images/recipes/kerala-beef-curry-banner.webp',
    imageCutout: '/images/recipes/kerala-beef-curry-cutout.webp',
    ingredients: [
      '750g beef, cubed',
      '2 tbsp ROASTICOCO',
      '3 onions',
      '4 tomatoes',
      '2 tsp black pepper (Malabar pepper)',
      '1 tsp garam masala',
      'Coconut oil, curry leaves',
      'Coconut vinegar or tamarind',
    ],
    steps: [
      'Marinate beef with turmeric, chili, salt for 30 minutes minimum.',
      'Heat coconut oil to smoking. Add curry leaves — let them crisp. Add onions and cook very slowly until dark caramel.',
      'Add ROASTICOCO and black pepper. This combination is the heart of Nadan style. Cook 2 minutes.',
      'Add beef on high heat. Sear thoroughly before adding tomatoes.',
      'Add tomatoes, cook until integrated. Add ½ cup water, cover, cook on medium-low for 35 minutes.',
      'Uncover and cook on high for 10 minutes — the masala should coat the beef darkly. Finish with coconut vinegar.',
    ],
    tip: "Black pepper is non-negotiable for Nadan beef curry. ROASTICOCO's roasted coconut and the Malabar pepper create a flavor combination unique to this recipe.",
    tags: ['beef', 'nadan', 'malabar'],
    featured: false,
  },
  {
    id: 'fish-curry',
    title: 'Kerala Fish Curry (Varutharacha Meen)',
    titleAr: 'كاري السمك الكيرالي',
    category: 'Fish',
    prepTime: '15 min',
    cookTime: '25 min',
    prepISO: 'PT15M',
    cookISO: 'PT25M',
    servings: 4,
    difficulty: 'Easy',
    roasticocoAmount: '3 tablespoons',
    productSlug: 'roasticoco',
    description:
      'Varutharacha meen curry — tangy Kerala fish curry in a roasted-coconut gravy. ROASTICOCO delivers the deep, nutty base that traditionally takes an hour of roasting and grinding.',
    image: '/images/recipes/kerala-fish-curry-banner.webp',
    imageCutout: '/images/recipes/kerala-fish-curry-cutout.webp',
    ingredients: [
      '600g firm white fish (kingfish or seer fish), cut into steaks',
      '3 tbsp ROASTICOCO',
      '2 pieces kudampuli (Malabar tamarind), soaked in warm water',
      '10 shallots, sliced fine',
      '1 tbsp ginger, julienned',
      '4 cloves garlic, sliced',
      '2 green chilies, slit',
      '1 tsp kashmiri chili powder',
      '¼ tsp turmeric',
      '3 tbsp coconut oil',
      '2 sprigs fresh curry leaves',
      'Salt to taste',
    ],
    steps: [
      'Soak the kudampuli in half a cup of warm water for 15 minutes. Rub the fish steaks with a little salt and turmeric; set aside.',
      'Heat coconut oil in a clay pot or heavy pan. Add curry leaves and let them crackle. Add shallots and cook until soft and golden.',
      'Add ginger, garlic and green chilies; sauté until the raw smell disappears — about 2 minutes.',
      'Add ROASTICOCO, kashmiri chili and turmeric. Stir constantly for 60 seconds until the coconut darkens and smells nutty — this is the varutharacha heart of the curry.',
      'Pour in 1½ cups water along with the kudampuli and its soaking water. Season with salt and simmer 5 minutes until the gravy thickens slightly.',
      'Slide in the fish in a single layer. Spoon gravy over, cover and simmer gently for 8–10 minutes. Swirl the pan instead of stirring so the fish stays whole. Rest 10 minutes, then serve with rice or kappa.',
    ],
    tip: 'Like every Kerala meen curry, this tastes even better after a few hours — the fish drinks in the roasted-coconut gravy. No kudampuli? Use a small lime-sized ball of tamarind instead.',
    tags: ['fish', 'meen curry', 'varutharacha', 'seafood'],
    featured: false,
  },
]

export const FEATURED_RECIPES = RECIPES.filter((r) => r.featured)

export function getRecipe(id: string): Recipe | undefined {
  return RECIPES.find((r) => r.id === id)
}
