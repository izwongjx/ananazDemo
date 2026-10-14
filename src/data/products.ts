import { Droplets, Sparkles, FlaskConical, LucideIcon, Leaf, Sun, Moon, Wind, Heart, Shield, Flower2 } from 'lucide-react'

export interface ProductItem {
  id: string
  name: string
  brand: string
  category: string
  size: string
  price: string
  icon: LucideIcon
  tagColor: string
  tag: string
  shortDesc: string
  description: string
  keyBenefits: string[]
  howToUse: string[]
  heroIngredients: string[]
  shopeeLink: string
  filterCategory: string
  image?: string
}

export const productsData: ProductItem[] = [
  {
    id: 'la-rose-cream',
    image: '/images/products/la-rose-cream/IMG_0232.PNG',
    name: 'SINA LA ROSE CREAM',
    brand: 'Sina Botanical',
    category: 'Moisturiser',
    size: '50 g',
    price: 'RM TBD',
    icon: Heart,
    tagColor: 'bg-[#C18C74] text-white',
    tag: 'Universal Barrier Recovery Moisturiser',
    shortDesc: 'Healthy skin begins with a healthy barrier.',
    description: 'Sina La Rose Cream is a lightweight botanical moisturiser designed to replenish hydration, strengthen the skin barrier and deliver lasting comfort without heaviness. Suitable for daily use, it leaves skin feeling soft, balanced and naturally radiant.',
    keyBenefits: [
      'Deep hydration & moisture locking',
      'Strengthens compromised skin barrier',
      'Soothes sensitive or reactive skin',
      'Lightweight, non-greasy velvet finish',
      'Supports healthier-looking skin',
      'Suitable for daily use in humid climates'
    ],
    howToUse: [
      'Apply morning and evening after serum.',
      'Massage gently onto face and neck until fully absorbed.'
    ],
    heroIngredients: [
      'Rose Hydrosol',
      'Chamomile Hydrosol',
      'Niacinamide',
      'Panthenol',
      'Ceramide Complex',
      'Cupuaçu Butter',
      'Squalane',
      'Acai Extract'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Moisturising'
  },
  {
    id: 'eo-renew-cream',
    image: '/images/products/eo-renew-cream/IMG_0233.PNG',
    name: 'SINA EO RENEW CREAM',
    brand: 'Sina Botanical',
    category: 'Renewal Cream',
    size: '50 g',
    price: 'RM TBD',
    icon: Sparkles,
    tagColor: 'bg-[#2D8B8E] text-white',
    tag: 'Intensive Skin Renewal Cream',
    shortDesc: 'Essential nourishment and cellular renewal support.',
    description: 'Sina EO Renew Cream delivers powerful essential oil complex infusion and botanical lipid nourishment to revitalise dull, tired skin and restore smooth youthful elasticity.',
    keyBenefits: [
      'Promotes cellular renewal & smooth texture',
      'Restores youthful skin elasticity',
      'Nourishes dry and fatigued skin',
      'Strengthens protective skin barrier',
      'Provides a natural radiant glow'
    ],
    howToUse: [
      'Apply morning and night to clean face and neck.',
      'Gently press into skin until absorbed.'
    ],
    heroIngredients: [
      'Essential Oil Complex',
      'Botanical Lipids',
      'Niacinamide',
      'Vitamin E',
      'Plant Squalane'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Moisturising'
  },
  {
    id: 'rosea-cream',
    image: '/images/products/roscea-cream/IMG_1362.PNG',
    name: 'SINA ROSEA CREAM',
    brand: 'Sina Botanical',
    category: 'Recovery Cream',
    size: '50 g',
    price: 'RM TBD',
    icon: Droplets,
    tagColor: 'bg-[#398880] text-white',
    tag: 'Intense Barrier Recovery Cream',
    shortDesc: 'Comfort for mature, dry and sensitive skin.',
    description: 'Created for skin experiencing dryness, hormonal changes and reduced elasticity, Sina Rosea Cream provides long-lasting hydration while restoring softness, suppleness and everyday comfort.',
    keyBenefits: [
      'Intensive moisture replenishment',
      'Accelerated barrier recovery',
      'Comforts dry and irritated skin',
      'Improves skin suppleness & elasticity',
      'Supports healthy mature skin',
      'Natural healthy radiance'
    ],
    howToUse: [
      'Apply morning and evening after serum.',
      'May be layered with Black Gold Serum for extra nourishment.'
    ],
    heroIngredients: [
      'Multi-Molecular Hyaluronic Acid',
      'Cupuaçu Butter',
      'Mango Butter',
      'Hydrolysed Soy Protein',
      'Ceramide',
      'Squalane'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Moisturising'
  },
  {
    id: 'black-gold-serum',
    image: '/images/products/black-gold-serum/IMG_1378.PNG',
    name: 'SINA BLACK GOLD SERUM',
    brand: 'Sina Botanical',
    category: 'Serum',
    size: '30 ml',
    price: 'RM TBD',
    icon: Sun,
    tagColor: 'bg-dark text-gold',
    tag: 'Botanical Lipid Recovery Serum',
    shortDesc: 'Luxury nourishment for healthy, glowing skin.',
    description: 'A luxurious blend of premium botanical oils and concentrated active serums designed to replenish essential lipids, strengthen the skin barrier and restore a healthy natural glow.',
    keyBenefits: [
      'Deep lipid nourishment',
      'Strengthens skin barrier resilience',
      'Promotes a healthy, radiant glow',
      'Supports mature skin vitality',
      'Silky smooth weightless finish'
    ],
    howToUse: [
      'Apply 2–3 drops after moisturiser or mix with La Rose Cream for enhanced nourishment.',
      'May also be used as the final step in your night routine.'
    ],
    heroIngredients: [
      'Jojoba Seed Oil',
      'Argan Kernel Oil',
      'Rosehip Fruit Oil',
      'Sea Buckthorn Oil',
      'Tamanu Seed Oil',
      'Plant Squalane'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Serum'
  },
  {
    id: 'lunelle-night',
    image: '/images/products/lunelle-night/Lunnelle Night Cream.PNG',
    name: 'SINA LUNELLE NIGHT CREAM',
    brand: 'Sina Botanical',
    category: 'Night Cream',
    size: '50 g',
    price: 'RM TBD',
    icon: Moon,
    tagColor: 'bg-[#2b2b2b] text-white',
    tag: 'Brightening & Age-Well Night Cream',
    shortDesc: 'Wake up to healthier, brighter-looking skin.',
    description: 'A nourishing overnight cream developed to improve skin tone, hydration and barrier strength while supporting graceful ageing.',
    keyBenefits: [
      'Brightens uneven skin tone & dark spots',
      'Overnight deep hydration',
      'Supports skin elasticity & firmness',
      'Age-well rejuvenation',
      'Barrier recovery while you sleep'
    ],
    howToUse: [
      'Apply every evening onto clean skin as the final skincare step.'
    ],
    heroIngredients: [
      'N-Acetyl Glucosamine',
      'Tranexamic Acid',
      'Alpha Arbutin',
      'Coenzyme Q10',
      'Peptides',
      'Botanical Oils'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Moisturising'
  },
  {
    id: 'buttermilk-cleansing-balm',
    image: '/images/products/butter-milk-double-cleanse/IMG_9808.PNG',
    name: 'SINA BUTTERMILK DOUBLE CLEANSING BALM',
    brand: 'Sina Botanical',
    category: 'Cleansing Balm',
    size: '50 g',
    price: 'RM TBD',
    icon: Droplets,
    tagColor: 'bg-[#E8C98A] text-dark',
    tag: 'Nourishing Balm-to-Milk Cleanser',
    shortDesc: 'Gentle, melt-away cleansing for silky smooth skin.',
    description: 'Rich in botanical extracts and buttermilk proteins, this cleansing balm gently dissolves makeup, sun protection and urban pollutants while keeping skin supple and hydrated.',
    keyBenefits: [
      'Melts away heavy makeup & waterproof SPF',
      'Nourishes and softens rough skin texture',
      'Soothes skin during double cleansing',
      'No tight or greasy residue after rinse'
    ],
    howToUse: [
      'Massage onto dry skin with dry fingertips.',
      'Emulsify with a little water into a smooth milk and rinse clean.'
    ],
    heroIngredients: [
      'Buttermilk Protein Extract',
      'Sunflower Seed Oil',
      'Sweet Almond Oil',
      'Vitamin E'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Cleansing'
  },
  {
    id: 'moroccan-clay-balm',
    image: '/images/products/moroccan-clay-balm/Morrocan Clay.PNG',
    name: 'SINA MOROCCAN CLAY DOUBLE CLEANSING BALM',
    brand: 'Sina Botanical',
    category: 'Cleansing Balm',
    size: '50 g',
    price: 'RM TBD',
    icon: Droplets,
    tagColor: 'bg-[#C18C74] text-white',
    tag: 'Luxurious Balm-to-Milk Cleanser',
    shortDesc: 'Healthy skin begins with a truly clean canvas.',
    description: 'Sina Moroccan Clay Double Cleansing Balm is a luxurious balm-to-milk cleanser that effortlessly melts away makeup, sunscreen, excess sebum and daily impurities without stripping moisture.',
    keyBenefits: [
      'Dissolves stubborn makeup & impurities',
      'Removes sunscreen thoroughly',
      'Lifts excess sebum with Moroccan Clay',
      'Leaves skin soft, comfortable & purified'
    ],
    howToUse: [
      'Massage onto dry skin using dry hands.',
      'Add warm water to emulsify into a milky texture.',
      'Rinse thoroughly with water.'
    ],
    heroIngredients: [
      'Moroccan Rhassoul Clay',
      'Sunflower Seed Oil',
      'Jojoba Seed Oil',
      'Vitamin E'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Cleansing'
  },
  {
    id: 'calendula-healing-balm',
    image: '/images/products/calendula-healing-balm/IMG_9809.PNG',
    name: 'SINA CALENDULA HEALING BALM',
    brand: 'Sina Botanical',
    category: 'Healing Balm',
    size: '30 g',
    price: 'RM TBD',
    icon: Flower2,
    tagColor: 'bg-[#E5C158] text-dark',
    tag: 'Soothing & Barrier Repair Balm',
    shortDesc: 'Targeted botanical relief for dry, irritated skin spots.',
    description: 'Formulated with concentrated Calendula flower infusion and botanical waxes to calm redness, repair compromised barrier areas and seal in protective comfort.',
    keyBenefits: [
      'Instantly calms irritation & redness',
      'Accelerates skin barrier repair',
      'Protects sensitive or dry patches',
      'Multipurpose soothing ointment'
    ],
    howToUse: [
      'Warm a small amount between clean fingertips.',
      'Apply directly to dry or irritated patches as needed.'
    ],
    heroIngredients: [
      'Calendula Officinalis Flower Extract',
      'Shea Butter',
      'Beeswax',
      'Chamomile Oil',
      'Centella Asiatica (CICA)'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Protection'
  },
  {
    id: 'licorice-cleanser',
    image: '/images/products/licorice-cleanser/Licorice Root.PNG',
    name: 'SINA LICORICE ROOT CLEANSING GEL',
    brand: 'Sina Botanical',
    category: 'Cleanser',
    size: '100 ml',
    price: 'RM TBD',
    icon: Leaf,
    tagColor: 'bg-dark text-white',
    tag: 'Gentle Botanical Facial Cleanser',
    shortDesc: 'Cleanse without compromising your skin barrier.',
    description: 'A gentle cleansing gel formulated to remove daily impurities while maintaining skin hydration, comfort and brightening support.',
    keyBenefits: [
      'Removes daily impurities & excess oil',
      'Maintains essential skin hydration',
      'Brightening support for uneven skin tone',
      'Soothes & calms sensitive skin'
    ],
    howToUse: [
      'Massage onto damp face and neck.',
      'Rinse thoroughly with warm water morning and evening.'
    ],
    heroIngredients: [
      'Licorice Root Extract',
      'Chamomile Extract',
      'Panthenol (Vitamin B5)',
      'Glycerin'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Cleansing'
  },
  {
    id: 'rose-hydra-mist',
    image: '/images/products/rose-hydra-mist/Rose Hydra Mist.PNG',
    name: 'SINA ROSE HYDRA MIST',
    brand: 'Sina Botanical',
    category: 'Hydration Mist',
    size: '50 ml',
    price: 'RM TBD',
    icon: Wind,
    tagColor: 'bg-[#E8C98A] text-dark',
    tag: 'Botanical Hydration Mist',
    shortDesc: 'Instant hydration. Anytime. Anywhere.',
    description: 'A refreshing botanical mist that hydrates, comforts and prepares the skin for better absorption of serums and moisturisers.',
    keyBenefits: [
      'Instant hydration boost on-the-go',
      'Refreshes tired or overheated skin',
      'Soothes skin sensitivity & redness',
      'Prepares skin for optimal serum absorption'
    ],
    howToUse: [
      'Mist generously onto clean face after cleansing or throughout the day.'
    ],
    heroIngredients: [
      'Rose Hydrosol',
      'Chamomile Hydrosol',
      'Sodium Hyaluronate',
      'Panthenol',
      'Licorice Root Extract'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Toning'
  },
  {
    id: 'willow-bark-cleanser',
    image: '/images/products/willow-bark-cleanser/IMG_9812.PNG',
    name: 'SINA WILLOW BARK CLARIFYING GEL CLEANSER',
    brand: 'Sina Botanical',
    category: 'Cleanser',
    size: '100 ml',
    price: 'RM TBD',
    icon: Leaf,
    tagColor: 'bg-[#398880] text-white',
    tag: 'Pore Clarifying Botanical Gel',
    shortDesc: 'Natural BHA pore refining cleanser for clear skin.',
    description: 'Harnesses natural Willow Bark extract to gently clarify clogged pores, balance excess oil and smooth rough skin texture without over-drying.',
    keyBenefits: [
      'Clears pore congestion & blackheads',
      'Balances oil production without dryness',
      'Refines rough skin texture',
      'Soothes active breakouts & inflammation'
    ],
    howToUse: [
      'Lather gel with water and gently massage over face.',
      'Rinse clean with lukewarm water. Use daily.'
    ],
    heroIngredients: [
      'Willow Bark Extract (Natural Salicin)',
      'Tea Tree Leaf Water',
      'Green Tea Extract',
      'Allantoin'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Cleansing'
  },
  {
    id: 'rice-rose-serum',
    image: '/images/products/rice-rose-serum/Rice and Rose Serum.PNG',
    name: 'SINA RICE & ROSE SERUM',
    brand: 'Sina Botanical',
    category: 'Serum',
    size: '30 ml',
    price: 'RM TBD',
    icon: Shield,
    tagColor: 'bg-[#C18C74] text-white',
    tag: 'Strengthen • Brighten • Recover',
    shortDesc: 'Restores hydration and strengthens skin resilience.',
    description: 'A lightweight botanical serum developed to restore hydration, strengthen the skin barrier and improve skin resilience and radiance.',
    keyBenefits: [
      'Barrier repair & strengthening',
      'Weightless deep hydration',
      'Improves overall skin comfort & texture',
      'Supports a healthy natural glow'
    ],
    howToUse: [
      'Apply 2–3 pumps after cleansing or mist.',
      'Follow with moisturiser.'
    ],
    heroIngredients: [
      'Hydrolysed Rice Protein',
      'Rose Hydrosol',
      'Panthenol',
      'Ceramide Complex',
      'Centella Asiatica Extract'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Serum'
  },
  {
    id: 'bakuchiol-serum',
    image: '/images/products/bakuchiol-serum/Bakuchoil.PNG',
    name: 'SINA BAKUCHIOL LUMI PHASE SERUM',
    brand: 'Sina Botanical',
    category: 'Serum',
    size: '30 ml',
    price: 'RM TBD',
    icon: Sparkles,
    tagColor: 'bg-gold text-white',
    tag: 'Botanical Age-Well Recovery Serum',
    shortDesc: 'Graceful ageing begins with healthy skin.',
    description: 'A luxurious bi-phase serum combining Bakuchiol, CoQ10, and botanical hydration to improve skin comfort, firmness and barrier resilience.',
    keyBenefits: [
      'Improves skin firmness & elasticity',
      'Supports smooth collagen appearance',
      'Deep nourishment and luminous glow',
      'Gentle plant-based retinol alternative'
    ],
    howToUse: [
      'Shake bottle well to mix bi-phase formula.',
      'Dispense 2–3 drops and press into skin.'
    ],
    heroIngredients: [
      'Bakuchiol',
      'Coenzyme Q10',
      'Ceramide Complex',
      'Niacinamide',
      'Sodium Hyaluronate'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Serum'
  },
  {
    id: 'seabuckthorn-mask',
    image: '/images/products/seabuckthorn-mask/Sea Buckthorn Mask.PNG',
    name: 'SINA SEA BUCKTHORN PUDDING MASK',
    brand: 'Sina Botanical',
    category: 'Sleeping Mask',
    size: '50 g',
    price: 'RM TBD',
    icon: FlaskConical,
    tagColor: 'bg-[#D4A373] text-white',
    tag: 'Overnight Botanical Recovery Mask',
    shortDesc: 'Wake up with deeply nourished skin.',
    description: 'A rich pudding-textured sleeping mask that seals in moisture overnight while helping restore softness, radiance and skin comfort.',
    keyBenefits: [
      'Intense overnight lipid nourishment',
      'Seals in moisture for soft, supple skin',
      'Restores healthy morning glow',
      'Protects skin barrier against moisture loss'
    ],
    howToUse: [
      'Apply generously as the final step of evening routine.',
      'Leave on overnight and rinse in morning.'
    ],
    heroIngredients: [
      'Sea Buckthorn Oil',
      'Hyaluronic Acid',
      'Botanical Oils',
      'Vitamin E'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Moisturising'
  },
  {
    id: 'tamanu-cream',
    image: '/images/products/tamanu-cream/Tamanu Curcumin Cream.PNG',
    name: 'SINA TAMANU PLUS CURCUMIN ACNE CREAM',
    brand: 'Sina Botanical',
    category: 'Acne Cream',
    size: '30 g',
    price: 'RM TBD',
    icon: Leaf,
    tagColor: 'bg-[#5B8266] text-white',
    tag: 'Botanical Blemish Recovery Cream',
    shortDesc: 'Targeted soothing care for blemish-prone skin.',
    description: 'Formulated with Tamanu oil and Curcumin extract to soothe active blemishes, calm redness, and balance oil production for a clear, comfortable complexion.',
    keyBenefits: [
      'Targeted blemish soothing & recovery',
      'Curcumin & Tamanu anti-redness care',
      'Balances sebum without drying skin',
      'Lightweight, non-greasy fresh finish'
    ],
    howToUse: [
      'Apply morning and evening to blemish areas or full face after serum.'
    ],
    heroIngredients: [
      'Tamanu Seed Oil',
      'Curcumin Extract',
      'Niacinamide',
      'Panthenol',
      'Ceramide Complex'
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: 'Moisturising'
  }
]
