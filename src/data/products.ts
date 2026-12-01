import { Droplets, Sparkles, FlaskConical, LucideIcon, Leaf, Sun, Moon, Wind, Heart, Flower2 } from 'lucide-react'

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
    id: "moroccan-clay-balm",
    image: "/images/products/moroccan-clay-balm/Morrocan Clay.PNG",
    name: "SINA MOROCCAN CLAY DOUBLE CLEANSING BALM",
    brand: "Sina Botanical",
    category: "Cleansing Balm",
    size: "50 g",
    price: "RM 65",
    icon: Droplets,
    tagColor: "bg-[#C18C74] text-white",
    tag: "Deep Cleansing Botanical Balm",
    shortDesc: "A mineral-rich balm that dissolves makeup, sunscreen, and daily impurities.",
    description: "A Moroccan clay cleansing balm formulated to dissolve makeup, sunscreen, and impurities while rice bran oil helps maintain hydration and softness. It rinses clean without leaving a heavy residue.",
    keyBenefits: [
      "Deeply cleanses dirt, oil, and impurities with Moroccan clay",
      "Melts away makeup and sunscreen",
      "Rice bran oil helps hydrate and soften the skin"
    ],
    howToUse: [
      "Massage onto dry skin to dissolve makeup, sunscreen, and impurities.",
      "Rinse or remove as directed.",
      "Follow with Licorice Root Cleansing Gel."
    ],
    heroIngredients: [
      "Moroccan clay",
      "Cold-pressed rice bran oil"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Cleansing",
  },
  {
    id: "licorice-cleanser",
    image: "/images/products/licorice-cleanser/Licorice Root.PNG",
    name: "SINA LICORICE ROOT CLEANSING GEL",
    brand: "Sina Botanical",
    category: "Cleanser",
    size: "50 ml",
    price: "RM 78",
    icon: Leaf,
    tagColor: "bg-dark text-white",
    tag: "Brightening Botanical Cleanser",
    shortDesc: "A gentle gel cleanser that purifies without stripping the skin.",
    description: "A gentle cleansing gel with licorice root, aloe vera, and lavender oil that removes impurities while helping to brighten the complexion and even the appearance of skin tone. It leaves the skin feeling clean, soft, and refreshed.",
    keyBenefits: [
      "Helps brighten and even the look of skin tone",
      "Gently removes impurities without stripping the skin",
      "Aloe vera and lavender help soothe and refresh the skin"
    ],
    howToUse: [
      "Use in the morning or as the second cleanse after the cleansing balm.",
      "Massage onto damp skin, then rinse thoroughly."
    ],
    heroIngredients: [
      "Licorice root",
      "Aloe vera",
      "Lavender oil"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Cleansing",
  },
  {
    id: "bakuchiol-serum",
    image: "/images/products/bakuchiol-serum/Bakuchoil.PNG",
    name: "SINA BAKUCHIOL LUMIPHASE SERUM",
    brand: "Sina Botanical",
    category: "Serum",
    size: "30 ml",
    price: "RM 118",
    icon: FlaskConical,
    tagColor: "bg-[#2D8B8E] text-white",
    tag: "Botanical Retinol Alternative",
    shortDesc: "A gentle bakuchiol serum for smoother, brighter, and hydrated skin.",
    description: "A botanical serum formulated with bakuchiol and botanical oils to support skin renewal, improve the appearance of fine lines, and promote a brighter, more even-looking complexion. It also helps support the skin barrier and hydration.",
    keyBenefits: [
      "Helps smooth the appearance of fine lines",
      "Supports a brighter, more even-looking complexion",
      "Helps support the skin barrier and hydration"
    ],
    howToUse: [
      "Apply to clean skin.",
      "At night, follow with NAG 1% Lunelle Night Cream."
    ],
    heroIngredients: [
      "Bakuchiol",
      "Botanical oils"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Serum",
  },
  {
    id: "la-rose-cream",
    image: "/images/products/la-rose-cream/IMG_0232.PNG",
    name: "SINA LA ROSE CREAM",
    brand: "Sina Botanical",
    category: "Moisturiser",
    size: "30 g",
    price: "RM 90",
    icon: Heart,
    tagColor: "bg-[#C18C74] text-white",
    tag: "Hydrating Botanical Moisturiser",
    shortDesc: "Long-lasting hydration with a soft, natural glow.",
    description: "A lightweight moisturiser with rose essence and botanical extracts that provides long-lasting hydration, soothes sensitive-feeling skin, and enhances the skin's natural glow. It layers comfortably over serum.",
    keyBenefits: [
      "Provides long-lasting hydration",
      "Helps soothe sensitive-feeling skin",
      "Softens the skin and enhances its natural glow"
    ],
    howToUse: [
      "Apply as the final step of your morning or evening routine.",
      "It may be layered over serum; at night, pair with Sea Buckthorn Pudding Mask if desired."
    ],
    heroIngredients: [
      "Rose essence",
      "Botanical extracts"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "telang-biru-cream",
    name: "SINA TELANG BIRU CREAM",
    brand: "Sina Botanical",
    category: "Soothing Cream",
    size: "30 g",
    price: "RM 90",
    icon: Flower2,
    tagColor: "bg-[#4B6FA8] text-white",
    tag: "Soothing Blue Pea Cream",
    shortDesc: "Calming hydration for redness, dryness, and sensitive-feeling skin.",
    description: "A soothing cream formulated with blue pea flower and calendula extracts to calm the look of redness and irritation while restoring hydration and softness. It is suitable for tired or sensitive-feeling skin.",
    keyBenefits: [
      "Helps calm redness and irritation",
      "Restores hydration and softness",
      "Refreshes tired or sensitive-feeling skin"
    ],
    howToUse: [
      "Apply morning and evening to clean skin.",
      "For extra nighttime nourishment, pair with Sea Buckthorn Pudding Mask."
    ],
    heroIngredients: [
      "Blue pea flower",
      "Calendula extracts"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "tamanu-cream",
    image: "/images/products/tamanu-cream/Tamanu Curcumin Cream.PNG",
    name: "SINA TAMANU & CURCUMIN ACNE CREAM",
    brand: "Sina Botanical",
    category: "Acne Cream",
    size: "30 g",
    price: "RM 90",
    icon: Leaf,
    tagColor: "bg-[#5B8266] text-white",
    tag: "Botanical Blemish Recovery Cream",
    shortDesc: "Targeted care for blemishes, redness, and inflammation.",
    description: "A targeted cream with tamanu oil and curcumin to help address blemishes and breakouts, soothe the look of redness and inflammation, and support the skin's recovery. It has a lightweight, non-greasy finish.",
    keyBenefits: [
      "Helps target blemishes and breakouts",
      "Helps soothe the look of redness and inflammation",
      "Supports the skin's recovery"
    ],
    howToUse: [
      "Apply to cleansed skin, focusing on blemish-prone or inflamed areas.",
      "Follow with a calming mask or lightweight moisturiser if needed."
    ],
    heroIngredients: [
      "Tamanu oil",
      "Curcumin"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "lunelle-night",
    image: "/images/products/lunelle-night/Lunnelle Night Cream.PNG",
    name: "SINA NAG 1% LUNELLE NIGHT CREAM",
    brand: "Sina Botanical",
    category: "Night Cream",
    size: "30 g",
    price: "RM 118",
    icon: Moon,
    tagColor: "bg-[#2b2b2b] text-white",
    tag: "Brightening & Age-Well Night Cream",
    shortDesc: "Overnight hydration, brightening, and barrier support.",
    description: "A nourishing night cream with 1% N-acetyl glucosamine and peptides to help smooth the appearance of fine lines, replenish moisture overnight, and revive dull, tired-looking skin.",
    keyBenefits: [
      "Helps smooth the appearance of fine lines",
      "Replenishes and locks in moisture overnight",
      "Helps revive dull, tired-looking skin"
    ],
    howToUse: [
      "At night, apply over Bakuchiol Lumiphase Serum as the final moisturising step."
    ],
    heroIngredients: [
      "N-acetyl glucosamine (NAG) 1%",
      "Peptides"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "rose-hydra-mist",
    image: "/images/products/rose-hydra-mist/Rose Hydra Mist.PNG",
    name: "SINA ROSE HYDRA MIST",
    brand: "Sina Botanical",
    category: "Hydration Mist",
    size: "50 ml",
    price: "RM 78",
    icon: Wind,
    tagColor: "bg-[#E8C98A] text-dark",
    tag: "Botanical Hydration Mist",
    shortDesc: "Instant hydration and a fresh, dewy finish.",
    description: "A refreshing rose water mist that hydrates and soothes the skin while leaving a fresh, dewy-looking finish. It can be used after cleansing, throughout the day, or over makeup as a setting mist.",
    keyBenefits: [
      "Instantly refreshes and hydrates the skin",
      "Rose water helps soothe the skin",
      "Leaves a fresh, dewy-looking finish"
    ],
    howToUse: [
      "Spritz after cleansing as a toner, throughout the day for a refresh, or over makeup as a setting mist.",
      "Pair with La Rose Cream."
    ],
    heroIngredients: [
      "Rose water",
      "Botanical extracts"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Toning",
  },
  {
    id: "seabuckthorn-mask",
    image: "/images/products/seabuckthorn-mask/Sea Buckthorn Mask.PNG",
    name: "SINA SEA BUCKTHORN PUDDING MASK",
    brand: "Sina Botanical",
    category: "Sleeping Mask",
    size: "50 g",
    price: "RM 65",
    icon: Sparkles,
    tagColor: "bg-[#D98B3A] text-white",
    tag: "Overnight Nourishing Mask",
    shortDesc: "Intensive overnight hydration for a plumper, radiant-looking complexion.",
    description: "A rich overnight mask with sea buckthorn oil and botanical extracts that provides intensive hydration, helps soothe redness and irritation, and revives a plump, radiant-looking complexion.",
    keyBenefits: [
      "Provides intensive overnight hydration",
      "Helps soothe redness and irritation",
      "Revives a plump, radiant-looking complexion"
    ],
    howToUse: [
      "Apply a generous layer as the last step of your nighttime routine.",
      "Leave on overnight.",
      "Pair with Telang Biru Cream or La Rose Cream."
    ],
    heroIngredients: [
      "Sea buckthorn oil",
      "Botanical extracts"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "calendula-healing-balm",
    image: "/images/products/calendula-healing-balm/IMG_9809.PNG",
    name: "SINA CALENDULA HEALING BALM",
    brand: "Sina Botanical",
    category: "Healing Balm",
    size: "50 g",
    price: "RM 65",
    icon: Flower2,
    tagColor: "bg-[#E5C158] text-dark",
    tag: "Soothing Barrier Repair Balm",
    shortDesc: "Targeted relief for dry, cracked, and irritated skin.",
    description: "A concentrated balm with calendula and tamanu oil that helps soothe redness, itchiness, and discomfort while nourishing dry, cracked, or damaged-looking skin. It provides long-lasting moisture and is suitable for areas such as elbows, knees, and hands.",
    keyBenefits: [
      "Helps soothe redness, itchiness, and discomfort",
      "Nourishes dry, cracked, or damaged-looking skin",
      "Provides long-lasting moisture"
    ],
    howToUse: [
      "Apply to clean, dry areas such as the elbows, knees, and hands, and massage gently.",
      "Use as needed; apply a thicker layer overnight for extra care."
    ],
    heroIngredients: [
      "Calendula",
      "Tamanu oil"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Protection",
  },
  {
    id: "eo-renew-cream",
    image: "/images/products/eo-renew-cream/IMG_0233.PNG",
    name: "SINA EO RENEW CREAM",
    brand: "Sina Botanical",
    category: "Renewal Cream",
    size: "30 g / 10 g",
    price: "RM 220 / RM 75",
    icon: Sparkles,
    tagColor: "bg-[#2D8B8E] text-white",
    tag: "Intensive Skin Renewal Cream",
    shortDesc: "PHA and probiotic renewal for smoother, more hydrated skin.",
    description: "A renewal cream combining gluconolactone (PHA) and Lactococcus ferment lysate (a probiotic) with botanical extracts and vitamins A, C, and E. It gently exfoliates, supports skin renewal, and helps improve the appearance of dullness and fine lines while hydrating and supporting the skin barrier.",
    keyBenefits: [
      "Gently exfoliates and supports skin renewal with PHA and a probiotic",
      "Helps smooth skin texture and improve the appearance of dullness and fine lines",
      "Deeply hydrates and helps support the skin barrier",
      "Helps soothe and condition the skin with botanical extracts and vitamins A, C, and E",
      "Lightweight, non-greasy finish"
    ],
    howToUse: [
      "Apply to clean skin morning and night.",
      "For targeted application, apply directly to the affected area and reapply every 3–4 hours, as directed."
    ],
    heroIngredients: [
      "Gluconolactone (PHA)",
      "Lactococcus Ferment Lysate (probiotic)",
      "Sodium hyaluronate",
      "Betaine",
      "Squalane",
      "Botanical extracts",
      "Vitamins A, C, and E",
      "Retinol"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "black-gold-serum",
    image: "/images/products/black-gold-serum/IMG_1378.PNG",
    name: "SINA BLACK GOLD SERUM",
    brand: "Sina Botanical",
    category: "Serum",
    size: "5 ml",
    price: "RM 65",
    icon: Sun,
    tagColor: "bg-dark text-gold",
    tag: "Botanical Lipid Recovery Elixir",
    shortDesc: "A nourishing botanical oil elixir for dry and mature-looking skin.",
    description: "A botanical oil elixir with tamanu, camellia, jojoba, argan, squalane, evening primrose, rosehip, and sea buckthorn oils, supported by coenzyme Q10 and ceramide NP. It helps soften, smooth, and improve skin suppleness while providing a comforting, lipid-rich finish. The final formula and INCI are pending verification.",
    keyBenefits: [
      "Nourishes dry, tight, and mature-looking skin",
      "Helps soften, smooth, and improve skin suppleness",
      "Provides a comforting, lipid-rich finish and helps ease the feeling of tightness associated with dryness",
      "Suitable for the face, neck, hands, elbows, and cuticles"
    ],
    howToUse: [
      "Warm 1–3 drops between the fingertips and press onto slightly damp skin, ideally after a hydrating product.",
      "Use alone, layer over moisturiser, or mix one drop with a single application of cream in the palm immediately before use; do not mix into the original jar.",
      "May be used as the final step at night or on intact dry areas as needed.",
      "Avoid the eyes, mucous membranes, and broken or freshly treated skin.",
      "Patch test before first use, especially for reactive skin or sensitivities to botanical oils or fragrance."
    ],
    heroIngredients: [
      "Tamanu seed oil",
      "Camellia oil",
      "Jojoba oil",
      "Argan oil",
      "Squalane",
      "Evening primrose oil",
      "Rosehip oil",
      "Sea buckthorn oil",
      "Coenzyme Q10",
      "Ceramide NP"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Serum",
  },
  {
    id: "rice-rose-serum",
    image: "/images/products/rice-rose-serum/Rice and Rose Serum.PNG",
    name: "SINA RICE & ROSE RECOVERY ESSENCE",
    brand: "Sina Botanical",
    category: "Essence",
    size: "30 ml",
    price: "RM 115",
    icon: Droplets,
    tagColor: "bg-[#C9A227] text-dark",
    tag: "Hydration & Barrier Recovery Essence",
    shortDesc: "A lightweight essence for hydration, comfort, and antioxidant support.",
    description: "A lightweight, fast-absorbing essence with hyaluronic acid, D-panthenol, hydrolysed rice protein, rose extract, centella asiatica, licorice extract, and green tea polyphenols. It replenishes hydration, comforts dry and sensitive-feeling skin, and provides antioxidant support against everyday environmental stress.",
    keyBenefits: [
      "Lightweight, fast-absorbing essence that replenishes hydration",
      "Helps comfort dry, dehydrated, and sensitive-feeling skin",
      "Helps reduce the feeling of tightness and supports softer, smoother skin",
      "Provides antioxidant support against everyday environmental stress",
      "Prepares the skin for moisturiser and the next step of the Sinarosa Recovery Ritual"
    ],
    howToUse: [
      "After cleansing and misting, apply a small amount evenly over the face and neck.",
      "Gently press until absorbed, then follow with Embun Seri or your preferred moisturiser.",
      "Use morning and evening."
    ],
    heroIngredients: [
      "Hyaluronic acid",
      "D-panthenol (pro-vitamin B5)",
      "Hydrolysed rice protein",
      "Rose extract",
      "Centella asiatica",
      "Licorice extract",
      "Green tea polyphenols",
      "Propanediol"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Serum",
  },
  {
    id: "rosea-cream",
    image: "/images/products/roscea-cream/IMG_1362.PNG",
    name: "SINA ROSEA CREAM (EMBUN SERI)",
    brand: "Sina Botanical",
    category: "Recovery Cream",
    size: "30 g",
    price: "RM 89",
    icon: Droplets,
    tagColor: "bg-[#398880] text-white",
    tag: "Intense Barrier Recovery Cream",
    shortDesc: "Rich comfort for dry, mature, and sensitive-feeling skin.",
    description: "A comforting recovery cream with multi-molecular hyaluronic acid, cupuaçu butter, mango butter, hydrolysed soy protein, ceramide, and squalane. It replenishes hydration, supports the skin barrier, and restores softness and suppleness, particularly for skin experiencing dryness and hormonal changes.",
    keyBenefits: [
      "Non-greasy, comfortable finish",
      "Helps replenish hydration for dry and mature-looking skin",
      "Helps support the skin barrier and restore softness and suppleness",
      "Comforts skin experiencing dryness and hormonal changes",
      "Supports a healthy, naturally radiant appearance"
    ],
    howToUse: [
      "Apply morning and evening after serum.",
      "May be layered with Black Gold Serum for extra nourishment."
    ],
    heroIngredients: [
      "Multi-molecular hyaluronic acid",
      "Cupuaçu butter",
      "Mango butter",
      "Hydrolysed soy protein",
      "Ceramide",
      "Squalane"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Moisturising",
  },
  {
    id: "buttermilk-cleansing-balm",
    image: "/images/products/butter-milk-double-cleanse/IMG_9808.PNG",
    name: "SINA BUTTERMILK DOUBLE CLEANSING BALM",
    brand: "Sina Botanical",
    category: "Cleansing Balm",
    size: "50 g",
    price: "RM TBD",
    icon: Droplets,
    tagColor: "bg-[#E8C98A] text-dark",
    tag: "Nourishing Balm-to-Milk Cleanser",
    shortDesc: "Gentle, melt-away cleansing for soft, supple skin.",
    description: "A nourishing cleansing balm with buttermilk proteins and botanical oils that dissolves makeup, sunscreen, and daily pollutants while helping the skin remain supple and hydrated.",
    keyBenefits: [
      "Dissolves long-wearing makeup and water-resistant sunscreen",
      "Nourishes and softens rough skin texture",
      "Soothes the skin during double cleansing",
      "Rinses without a tight or greasy residue"
    ],
    howToUse: [
      "Massage onto dry skin with dry fingertips.",
      "Emulsify with a little water into a smooth milk and rinse clean."
    ],
    heroIngredients: [
      "Buttermilk protein extract",
      "Sunflower seed oil",
      "Sweet almond oil",
      "Vitamin E"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Cleansing",
  },
  {
    id: "willow-bark-cleanser",
    image: "/images/products/willow-bark-cleanser/IMG_9812.PNG",
    name: "SINA WILLOW BARK CLARIFYING GEL CLEANSER",
    brand: "Sina Botanical",
    category: "Cleanser",
    size: "100 ml",
    price: "RM TBD",
    icon: Leaf,
    tagColor: "bg-[#398880] text-white",
    tag: "Pore Clarifying Botanical Gel",
    shortDesc: "A natural BHA gel cleanser for clearer-looking skin.",
    description: "A clarifying gel cleanser with willow bark extract that helps clear congested pores, balance excess oil, and refine rough texture without over-drying.",
    keyBenefits: [
      "Clears pore congestion and blackheads",
      "Balances oil production without dryness",
      "Refines rough skin texture",
      "Helps soothe active breakouts and the look of inflammation"
    ],
    howToUse: [
      "Lather the gel with water and gently massage over the face.",
      "Rinse clean with lukewarm water. Use daily."
    ],
    heroIngredients: [
      "Willow bark extract (natural salicin)",
      "Tea tree leaf water",
      "Green tea extract",
      "Allantoin"
    ],
    shopeeLink: 'https://shopee.com.my/ananaz_medispa',
    filterCategory: "Cleansing",
  },
]
