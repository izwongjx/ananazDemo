import { SkinTreatment, skinTreatments } from './skinTreatments'
import { acneTreatments } from './acne'

// The launch menu groups the two closely related removal services:
// skin tags + seborrheic keratosis, and milia + oil cysts.
const findTreatment = (id: string) => {
  const treatment = skinTreatments.find((t) => t.id === id)
  if (!treatment) throw new Error(`Missing treatment: ${id}`)
  return treatment
}

const skinTag = findTreatment('skin-tag')
const milia = findTreatment('milia')
const hyperplasia = findTreatment('sebaceous-hyperplasia')

export const skinRestorationTreatments: SkinTreatment[] = [
  {
    ...skinTag,
    name: 'Skin Tag / Seborrheic Keratosis Removal',
    shortDesc: 'Flesh-coloured skin tags and waxy, stuck-on keratosis growths, removed with the same precise, minimally invasive approach.',
    overview: 'A clinical-grade procedure that uses targeted radiofrequency or plasma energy to safely remove skin tags and seborrheic keratosis at the root — leaving skin smooth, clear, and healed within days. Performed by certified therapists with 20+ years of expertise.',
    num: '01',
  },
  {
    ...milia,
    name: 'Milia / Oil Cyst Removal',
    shortDesc: 'Tiny white milia and blocked oil cysts beneath the skin, cleared through precise professional extraction.',
    num: '02',
  },
  { ...hyperplasia, num: '03' },
  { ...acneTreatments[0], id: 'acne', num: '04' },
]
