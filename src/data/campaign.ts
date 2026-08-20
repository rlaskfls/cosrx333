import { publicAsset } from '../lib/publicAsset'

export const CAMPAIGN = {
  name: 'COSRX Manifestation League',
  slogan: 'This is meant for you.',
  defaultSignal: '333',
  siteUrl:
    'https://www.cosrx.com/collections/all?utm_source=google&utm_medium=paid&utm_campaign=P+Max_%EB%B6%81%EB%AF%B8_BOFU_Brand_%EC%A0%84%ED%99%98&utm_id=22926075269&wm_source=google&wm_medium=ads&wm_ad_id=&wm_adgroup_id=&wm_campaign_id=22926075269&gad_source=1&gad_campaignid=22920266091&gbraid=0AAAAABnCP4v-exRS0yKHrssgNxSHjNkFs&gclid=CjwKCAjwqJXUBhBNEiwA8BgG7vzMZ0gGmsyjTdrQDuTMEVH8BAozxHPHO63f2phop38r42ttnYXZyxoCgI0QAvD_BwE',
  discountCode: 'COSRX333-XE872',
  hashtags: {
    primary: '#COSRX333',
    secondary: ['#COSRXLeague', '#ThisIsYourSign'],
  },
  labLabel: 'Seoul / Skincare Lab',
} as const

export type Product = {
  id: string
  angelNumber: string
  name: string
  description: string
  campaignLabel: string
  campaignCopy: string
  cta: string
  accent: 'pink' | 'neutral'
  image: string
  shopUrl?: string
}

export type AngelSignal = {
  number: string
  keyword: string
  phrase: string
  interpretation: string
  affirmation: string
  productId?: string
}

export const products: Product[] = [
  {
    id: 'eye-patch',
    angelNumber: '111',
    name: 'The Peptide Collagen Hydrogel Eye-Patch',
    description: 'A hydrogel eye patch for a short ritual around the eye area.',
    campaignLabel: '111 marks a beginning.',
    campaignCopy: '',
    cta: 'Go to shop',
    accent: 'pink',
    image: publicAsset('img/111.png'),
    shopUrl:
      'https://www.cosrx.com/collections/eye-care/products/the-peptide-collagen-hydrogel-eye-patch',
  },
  {
    id: 'booster',
    angelNumber: '666',
    name: 'The 6 Peptide Skin Booster',
    description:
      'A peptide booster that layers easily and supports a smoother, more hydrated look.',
    campaignLabel: '666 is your reset.',
    campaignCopy: '',
    cta: 'Go to shop',
    accent: 'neutral',
    image: publicAsset('img/666.png'),
    shopUrl:
      'https://www.cosrx.com/collections/peptide/products/the-6-peptide-skin-booster-serum',
  },
  {
    id: 'glow-pad',
    angelNumber: '888',
    name: 'Peptide Collagen Lifting Glow Pad',
    description: 'A glow pad for a refreshing everyday step.',
    campaignLabel: '888 is momentum.',
    campaignCopy: '',
    cta: 'Go to shop',
    accent: 'neutral',
    image: publicAsset('img/888.png'),
    shopUrl:
      'https://www.cosrx.com/collections/peptide/products/one-step-original-peptide-collagen-lifting-glow-pad',
  },
]

export const signals: AngelSignal[] = [
  {
    number: '111',
    keyword: 'Begin',
    phrase: 'Start small. Start your ritual.',
    interpretation: 'A cue to begin a small, repeatable ritual.',
    affirmation: 'A first step is enough.',
    productId: 'eye-patch',
  },
  {
    number: '222',
    keyword: 'Align',
    phrase: 'Match your pace. Let the routine settle.',
    interpretation: 'A pause to keep your routine consistent.',
    affirmation: 'Alignment is practice.',
  },
  {
    number: '333',
    keyword: 'Creativity',
    phrase: 'Creation / Expression / Play',
    interpretation:
      'A cue to invent your own ritual, not to copy someone else.',
    affirmation: 'Make the ritual yours.',
  },
  {
    number: '444',
    keyword: 'Ground',
    phrase: 'Return to the basics.',
    interpretation: 'Cleanse, treat, and stay with what your skin needs.',
    affirmation: 'Steady is a kind of glow.',
  },
  {
    number: '555',
    keyword: 'Change',
    phrase: 'A shift is available.',
    interpretation: 'Swap a step, simplify, or try a new peptide ritual.',
    affirmation: 'Change can be gentle.',
  },
  {
    number: '666',
    keyword: 'Reset',
    phrase: 'Return to your routine and build from there.',
    interpretation: 'A reset. Come back to your baseline and start again.',
    affirmation: 'Reset is returning, not starting over.',
    productId: 'booster',
  },
  {
    number: '777',
    keyword: 'Trust',
    phrase: 'Stay with the process.',
    interpretation: 'Keep the ritual on ordinary days.',
    affirmation: 'Trust the quiet days.',
  },
  {
    number: '888',
    keyword: 'Glow',
    phrase: 'Keep going, keep glowing.',
    interpretation: 'Momentum comes from continuing, not from one moment.',
    affirmation: 'Momentum looks like showing up again.',
    productId: 'glow-pad',
  },
]

export const howItWorks = [
  {
    step: '01',
    title: 'Find your signal',
    copy: 'Spot an angel number on campus, on the street, or in your feed.',
  },
  {
    step: '02',
    title: 'Scan',
    copy: 'Scan the COSRX QR code.',
  },
  {
    step: '03',
    title: 'Discover',
    copy: 'See what your number means and which step it unlocks.',
  },
  {
    step: '04',
    title: 'Start your routine',
    copy: 'Follow your signal and get your first product.',
  },
  {
    step: '05',
    title: 'Share your signal',
    copy: 'Post your ritual with the campaign hashtag.',
  },
] as const

export const claimSteps = [
  'Scan your signal',
  'Register your number',
  'Unlock your first product',
  'Start your COSRX ritual',
] as const

export function getSignal(number: string) {
  return signals.find((item) => item.number === number)
}

export function getProduct(id: string) {
  return products.find((item) => item.id === id)
}

export function getProductByNumber(number: string) {
  return products.find((item) => item.angelNumber === number)
}

export function resolveLandingSignal(search = window.location.search) {
  const requested = new URLSearchParams(search).get('n')
  if (requested && signals.some((item) => item.number === requested)) {
    return requested
  }
  return CAMPAIGN.defaultSignal
}
