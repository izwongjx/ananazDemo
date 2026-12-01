// ─── Body Wellness ────────────────────────────────────────────────────────────

export type AlaCarteService = {
  id: string
  name: string
  duration?: string
  price: string
  note?: string
}

export type BridalPackage = {
  id: string
  name: string
  price: string
  tagline: string
  includes: string[]
  /** Drop the Google Drive thumbnail here once the final image is exported. */
  image?: string
}

export const alaCarteServices: AlaCarteService[] = [
  { id: 'aroma-therapy-60', name: 'Aroma Therapy', duration: '60 mins', price: 'RM 119' },
  { id: 'aroma-therapy-90', name: 'Aroma Therapy', duration: '90 mins', price: 'RM 159' },
  { id: 'aroma-therapy-120', name: 'Aroma Therapy', duration: '120 mins', price: 'RM 199' },
  { id: 'traditional-therapy-60', name: 'Traditional Therapy', duration: '60 mins', price: 'RM 129' },
  { id: 'traditional-therapy-90', name: 'Traditional Therapy', duration: '90 mins', price: 'RM 179' },
  { id: 'traditional-therapy-120', name: 'Traditional Therapy', duration: '120 mins', price: 'RM 229' },
  { id: 'aromatherapy-sauna', name: 'Aromatherapy Sauna', price: 'RM 69' },
  { id: 'body-lulur', name: 'Body Lulur', price: 'RM 89' },
  { id: 'body-mask', name: 'Body Mask', price: 'RM 89' },
  { id: 'hydrotherapy-bath', name: 'Hydrotherapy Bath', price: 'RM 89' },
  { id: 'aura-herbal-bath', name: 'Aura Herbal Bath', price: 'RM 95' },
  { id: 'aura-milk-flower-bath', name: 'Aura Milk Flower Bath', price: 'RM 89' },
  { id: 'ananaz-signature-special-scrub', name: 'Ananaz Signature Special Scrub', price: 'RM 119' },
  { id: 'miss-v-steaming', name: 'Miss V Steaming (Tangas)', price: 'RM 69' },
  { id: 'sengkak-peranakan', name: 'Sengkak Peranakan', price: 'RM 299' },
]

export const bridalPackages: BridalPackage[] = [
  {
    id: 'mini-puteri',
    name: 'Mini Puteri',
    price: 'RM 229',
    tagline: 'A gentle first step into bridal self-care.',
    image: '/images/collection/body-wellness/signature-bridal-highlights/mini-puteri/main-service/thumbnail.jpg',
    includes: [
      'Aroma Therapy 60 mins',
      'Body Scrub',
      'Milk Bath',
      'Flower Bath',
      'Urutan Seri Wajah',
    ],
  },
  {
    id: 'mini-ratu',
    name: 'Mini Ratu',
    price: 'RM 299',
    tagline: 'A fuller bridal ritual with facial care included.',
    image: '/images/collection/body-wellness/signature-bridal-highlights/mini-ratu/main-service/thumbnail.jpg',
    includes: [
      'Aroma Therapy 60 mins',
      'Body Scrub',
      'Milk Bath',
      'Flower Bath',
      'Urutan Seri Wajah',
      'Aura Facial',
    ],
  },
  {
    id: 'mega-ratu',
    name: 'Mega Ratu',
    price: 'RM 399',
    tagline: 'The complete head-to-toe bridal experience.',
    image: '/images/collection/body-wellness/signature-bridal-highlights/mega-ratu/main-service/thumbnail.jpg',
    includes: [
      'Body Scrub',
      'Milk Bath',
      'Flower Bath',
      'Urutan Seri Wajah',
      'Aura Facial',
      'Head Relaxing Massage',
      'Tired Eyes Treatment',
    ],
  },
]
