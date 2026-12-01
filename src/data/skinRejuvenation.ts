import { SkinTreatment } from './skinTreatments'
import { skinBrightTreatments } from './skinBright'
import { glassSkinTreatments } from './glassSkin'

export const skinRejuvenationTreatments: SkinTreatment[] = [
  { ...skinBrightTreatments[0], num: '01' },
  {
    id: 'lightening-peel',
    mainServiceImg: '/images/collection/skin-rejuvenation-repair/lightening-peel/main-service/placeholder.jpg',
    treatmentProcessImg: '/images/collection/skin-rejuvenation-repair/lightening-peel/treatment-process/placeholder.jpg',
    beforeAfterImg: '/images/collection/skin-rejuvenation-repair/lightening-peel/before-after/placeholder.jpg',
    num: '02',
    name: 'Lightening Peel',
    tag: 'Brightening',
    tagColor: 'bg-gold text-off-white',
    price: 'RM 299',
    original: 'RM 450',
    duration: '45–60 min',
    sessions: '1 session',
    shortDesc: 'A gentle brightening peel that lifts dullness, softens pigmentation and restores an even, luminous complexion.',
    overview:
      'Lightening Peel\n\nA Gentle Reset for Brighter, More Even Skin\n\nA professional brightening peel designed to lift dead surface cells, soften the look of pigmentation and reveal a clearer, more luminous complexion.\n\nThe treatment combines gentle exfoliation with targeted brightening actives to improve uneven tone, dullness and post-blemish marks while respecting the skin barrier.\n\nIdeal for dull and tired-looking skin, uneven skin tone, superficial pigmentation, post-acne marks and clients preparing for a brighter, more radiant complexion.',
    tags: ['Brightens Tone', 'Softens Pigmentation', 'Smooths Texture', 'Refines Pores', 'Radiance Boost'],
    benefits: [
      { title: 'Reveals a brighter complexion', desc: 'Lifts dullness and restores a fresh, luminous finish.' },
      { title: 'Helps soften pigmentation', desc: 'Improves the look of uneven tone and surface dark spots over time.' },
      { title: 'Smooths rough texture', desc: 'Refines the skin surface for a softer, more polished feel.' },
      { title: 'Refines the look of pores', desc: 'Leaves the complexion clearer and more refined.' },
      { title: 'Supports an even skin tone', desc: 'Helps unify the complexion without stripping the skin.' },
    ],
    clientExperiencesTitle: 'How our clients feel after treatment',
    clientExperiences: [
      {
        emoji: '✨',
        title: 'A Fresher, Brighter Look',
        desc: 'Dullness lifts and the skin reflects light more evenly — the kind of glow you notice without makeup.',
      },
      {
        emoji: '🌤️',
        title: 'More Even in Natural Light',
        desc: 'Pigmentation and post-blemish marks look softened, so the complexion feels more balanced and uniform.',
      },
      {
        emoji: '💧',
        title: 'Smooth, Comfortable Skin',
        desc: 'The peel is calibrated to your skin, leaving it refined and comfortable rather than tight or stripped.',
      },
      {
        emoji: '📸',
        title: 'Ready for Every Photo',
        desc: 'A smoother, clearer canvas makes makeup sit better and helps you feel present in every frame.',
      },
    ],
    processDesc: 'Every step is thoughtfully designed to prepare, treat, soothe, and protect your skin — because precision does not stop at the procedure.',
    process: [
      { step: '01', title: 'Skin Consultation', desc: 'A professional assessment is conducted to evaluate your skin concern, treatment suitability, and desired outcome.' },
      { step: '02', title: 'Double Cleansing & Skin Preparation', desc: 'The skin is thoroughly cleansed to remove impurities, excess oil, and surface residue, creating the ideal foundation for treatment.' },
      { step: '03', title: 'Precision Skin Preparation', desc: 'The targeted area is carefully conditioned and prepared to optimise treatment comfort and effectiveness.' },
      { step: '04', title: 'Precision Procedure', desc: 'Using the Sam Precision Signature technique, each skin concern is treated with meticulous attention to detail, accuracy, and client comfort.' },
      { step: '05', title: 'Cold Compress', desc: 'A cooling therapy is performed to calm the skin, minimise discomfort, and promote post-treatment comfort.' },
      { step: '06', title: 'Recovery Mask', desc: 'A soothing mask is applied to comfort the skin and help reduce visible redness following the procedure.' },
      { step: '07', title: 'EO Renewal & Recovery', desc: 'Specialised post-treatment care is applied to support the skin\'s natural recovery process while restoring comfort and balance.' },
      { step: '08', title: 'Sun Protection', desc: 'The treatment concludes with protective sun care to help safeguard the skin and support optimal recovery.' },
    ],
    aftercare: [
      'Keep the skin hydrated and avoid harsh actives for 48 hours',
      'Apply the provided soothing recovery care morning and night',
      'Avoid direct sun exposure — use SPF 50+ daily for 2 weeks',
      'Do not pick or scratch any flaking skin',
      'Avoid steam rooms, saunas and intense exercise for 24 hours',
    ],
  },
  // Triple Glow is shared with Glass Skin — its image lives under that category.
  { ...glassSkinTreatments[0], num: '03' },
]
