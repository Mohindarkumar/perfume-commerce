import type { Product, ProductReview } from '@/types/product'
import { createSeededRandom, daysAgo, pick, pickMany, randomFloat, randomInt } from '@/mocks/generators/random'
import { bottlePhotos, avatarPhotos } from '@/mocks/generators/unsplashImages'

const random = createSeededRandom(1312)

const bottleImages = bottlePhotos

const reviewAuthors = [
  { name: 'Amelia Marsh', avatar: avatarPhotos[0]! },
  { name: 'Julien Renaud', avatar: avatarPhotos[1]! },
  { name: 'Sofia Kessler', avatar: avatarPhotos[2]! },
  { name: 'Leah Bianchi', avatar: avatarPhotos[3]! },
  { name: 'Nikhil Prasad', avatar: avatarPhotos[4]! },
  { name: 'Clara Voss', avatar: avatarPhotos[5]! },
]

const reviewTitles = [
  'A signature scent, finally',
  'Compliments every time I wear it',
  'Longevity is exceptional',
  'Elegant, not overpowering',
  'Worth every penny',
  'My new evening staple',
]

const reviewBodies = [
  'The dry-down is what sold me — it settles into something much warmer than the opening suggests.',
  'Projection is moderate, which I prefer. Lasts a full workday without becoming loud.',
  'I get asked what I am wearing almost every time. Packaging feels genuinely luxurious too.',
  'Took a few wears to appreciate the complexity, but now I reach for it constantly.',
  'Skin chemistry can change everything, but on me this lasted close to ten hours.',
]

function buildReviews(count: number): ProductReview[] {
  return Array.from({ length: count }).map((_, index) => {
    const author = pick(reviewAuthors, random)
    return {
      id: `rev-${index}-${Math.floor(random() * 100000)}`,
      author: author.name,
      avatar: author.avatar,
      rating: randomInt(4, 5, random),
      title: pick(reviewTitles, random),
      body: pick(reviewBodies, random),
      date: daysAgo(randomInt(3, 240, random)),
      verified: random() > 0.2,
    }
  })
}

interface ProductConcept {
  name: string
  brand: string
  brandSlug: string
  family: Product['family']
  category: Product['category']
  concentration: Product['concentration']
  shortDescription: string
  description: string
  notes: Product['notes']
  tags: string[]
  isNew?: boolean
  isBestSeller?: boolean
  isLimited?: boolean
  collectionSlugs: string[]
}

const concepts: ProductConcept[] = [
  {
    name: 'Noir Absolu',
    brand: 'Maison Noir',
    brandSlug: 'maison-noir',
    family: 'Woody & Amber',
    category: 'Unisex',
    concentration: 'Eau de Parfum',
    shortDescription: 'Smoked cedar and dark amber wrapped in black pepper.',
    description:
      'Our founding composition: a smoldering accord of smoked cedar and dark amber, opened by a flash of black pepper and closed with a whisper of labdanum. Built for evenings that run long.',
    notes: { top: ['Black Pepper', 'Bergamot'], heart: ['Smoked Cedar', 'Rose'], base: ['Dark Amber', 'Labdanum'] },
    tags: ['woody', 'evening', 'unisex'],
    isBestSeller: true,
    collectionSlugs: ['signature', 'winter-atelier'],
  },
  {
    name: 'Velvet Oud',
    brand: 'Ombre Rare',
    brandSlug: 'ombre-rare',
    family: 'Oriental',
    category: 'Unisex',
    concentration: 'Parfum',
    shortDescription: 'Rare Cambodian oud softened with saffron and rose.',
    description:
      'A reverent take on oud — tempered with saffron threads and Damascus rose so the wood reads plush rather than sharp. Extremely limited batch size due to raw material scarcity.',
    notes: { top: ['Saffron'], heart: ['Rose', 'Oud'], base: ['Sandalwood', 'Musk'] },
    tags: ['oud', 'rare', 'unisex'],
    isBestSeller: true,
    isLimited: true,
    collectionSlugs: ['rare'],
  },
  {
    name: 'Bone & Bergamot',
    brand: 'Maison Noir',
    brandSlug: 'maison-noir',
    family: 'Citrus & Aromatic',
    category: 'Unisex',
    concentration: 'Eau de Toilette',
    shortDescription: 'Sicilian bergamot over warm white musk.',
    description:
      'Bright Sicilian bergamot and petitgrain sit atop a bed of warm white musk and pale cedar — a clean, everyday signature that never tips into ordinary.',
    notes: { top: ['Bergamot', 'Petitgrain'], heart: ['Neroli'], base: ['White Musk', 'Cedar'] },
    tags: ['citrus', 'daytime'],
    isBestSeller: true,
    collectionSlugs: ['signature', 'travel'],
  },
  {
    name: 'Ambrette Bloom',
    brand: 'Villa Ambrette',
    brandSlug: 'villa-ambrette',
    family: 'Floral',
    category: 'For Her',
    concentration: 'Eau de Parfum',
    shortDescription: 'Ambrette seed and jasmine sambac in full bloom.',
    description:
      'A sun-drenched floral built around ambrette seed and jasmine sambac, finished with a soft musk that lingers like warm skin after a day in the garden.',
    notes: { top: ['Mandarin'], heart: ['Jasmine Sambac', 'Ambrette Seed'], base: ['Musk', 'Vanilla'] },
    tags: ['floral', 'feminine'],
    isNew: true,
    collectionSlugs: ['signature'],
  },
  {
    name: 'Fig & Vetiver',
    brand: 'Nord & Noble',
    brandSlug: 'nord-and-noble',
    family: 'Fresh & Aquatic',
    category: 'For Him',
    concentration: 'Eau de Toilette',
    shortDescription: 'Green fig leaf over dry vetiver root.',
    description:
      'Crisp fig leaf and cool aquatic notes give way to a dry, earthy vetiver base — restrained, clean, built for cold-weather mornings.',
    notes: { top: ['Fig Leaf', 'Sea Salt'], heart: ['Violet Leaf'], base: ['Vetiver', 'Ambroxan'] },
    tags: ['fresh', 'masculine'],
    collectionSlugs: ['signature', 'travel'],
  },
  {
    name: 'Praline Noir',
    brand: 'Lumière Privée',
    brandSlug: 'lumiere-privee',
    family: 'Gourmand',
    category: 'Unisex',
    concentration: 'Eau de Parfum',
    shortDescription: 'Roasted hazelnut praline and dark tonka.',
    description:
      'A gourmand without the sweetness overload — roasted hazelnut praline, dark tonka bean, and a bitter espresso accord for balance.',
    notes: { top: ['Espresso Accord'], heart: ['Hazelnut Praline'], base: ['Tonka Bean', 'Dark Chocolate'] },
    tags: ['gourmand', 'evening'],
    isNew: true,
    isLimited: true,
    collectionSlugs: ['rare', 'gifts'],
  },
  {
    name: 'Amber Reliquary',
    brand: 'Ombre Rare',
    brandSlug: 'ombre-rare',
    family: 'Oriental',
    category: 'Unisex',
    concentration: 'Parfum',
    shortDescription: 'Church-incense amber with a whisper of clove.',
    description:
      'Dense amber resin layered with frankincense and a trace of clove — devotional in structure, worn like a private ritual.',
    notes: { top: ['Clove'], heart: ['Frankincense', 'Benzoin'], base: ['Amber', 'Leather'] },
    tags: ['amber', 'incense'],
    isLimited: true,
    collectionSlugs: ['rare', 'winter-atelier'],
  },
  {
    name: 'Citron de Nuit',
    brand: 'Maison Noir',
    brandSlug: 'maison-noir',
    family: 'Citrus & Aromatic',
    category: 'Unisex',
    concentration: 'Eau de Parfum',
    shortDescription: 'Midnight citrus with a smoky myrrh base.',
    description:
      'What citrus smells like after dark — candied lemon peel over smoky myrrh and dried woods. Unexpected and quietly confident.',
    notes: { top: ['Lemon Peel', 'Cardamom'], heart: ['Myrrh'], base: ['Dried Woods', 'Musk'] },
    tags: ['citrus', 'evening'],
    collectionSlugs: ['signature'],
  },
  {
    name: 'Rose Ferrous',
    brand: 'Villa Ambrette',
    brandSlug: 'villa-ambrette',
    family: 'Floral',
    category: 'For Her',
    concentration: 'Eau de Parfum',
    shortDescription: 'Metallic rose with a cool green stem note.',
    description:
      'A modern rose with an unexpected metallic edge — green stem, cool pepper, and a rose absolute heart that reads more architectural than romantic.',
    notes: { top: ['Pink Pepper'], heart: ['Rose Absolute', 'Geranium'], base: ['Iron Accord', 'Musk'] },
    tags: ['floral', 'modern'],
    isNew: true,
    collectionSlugs: ['signature'],
  },
  {
    name: 'Salt & Cedarwood',
    brand: 'Nord & Noble',
    brandSlug: 'nord-and-noble',
    family: 'Fresh & Aquatic',
    category: 'For Him',
    concentration: 'Eau de Toilette',
    shortDescription: 'Sea salt and Atlas cedar, coastline cold.',
    description:
      'A Nordic coastline in a bottle — mineral sea salt, cold air, and dry Atlas cedar. Minimal, restrained, and endlessly wearable.',
    notes: { top: ['Sea Salt', 'Grapefruit'], heart: ['Juniper'], base: ['Atlas Cedar', 'Ambroxan'] },
    tags: ['fresh', 'minimal'],
    isBestSeller: true,
    collectionSlugs: ['signature', 'travel'],
  },
  {
    name: 'Velours de Miel',
    brand: 'Lumière Privée',
    brandSlug: 'lumiere-privee',
    family: 'Gourmand',
    category: 'For Her',
    concentration: 'Eau de Parfum',
    shortDescription: 'Wild honey and orris root, spun into velvet.',
    description:
      'Wild honey softened with powdery orris root and a trace of beeswax absolute — gourmand in concept, refined in execution.',
    notes: { top: ['Mandarin'], heart: ['Orris Root', 'Honey'], base: ['Beeswax', 'Vanilla'] },
    tags: ['gourmand', 'feminine'],
    collectionSlugs: ['gifts'],
  },
  {
    name: 'Onyx & Iris',
    brand: 'Maison Noir',
    brandSlug: 'maison-noir',
    family: 'Woody & Amber',
    category: 'Unisex',
    concentration: 'Parfum',
    shortDescription: 'Powdery iris grounded in black woods.',
    description:
      'Powdery iris root meets a foundation of near-black woods and smoked vetiver — cool and grounded, our most architectural composition.',
    notes: { top: ['Violet Leaf'], heart: ['Iris Root'], base: ['Black Woods', 'Smoked Vetiver'] },
    tags: ['woody', 'iris'],
    isLimited: true,
    collectionSlugs: ['rare', 'winter-atelier'],
  },
]

// Extend the hand-authored concepts with generated variations to reach a fuller catalog
const extraNames = [
  'Suede & Smoke',
  'Neroli Dusk',
  'Amber Solstice',
  'Wet Stone',
  'Tabac Rouge',
  'Ghost Orchid',
  'Copper Musk',
  'Fern & Frost',
  'Bitter Orange',
  'Midnight Fig',
  'Leather Bloom',
  'Quiet Storm',
]

const families: Product['family'][] = [
  'Woody & Amber',
  'Floral',
  'Oriental',
  'Citrus & Aromatic',
  'Fresh & Aquatic',
  'Gourmand',
]

const noteBank: Record<Product['family'], Product['notes']> = {
  'Woody & Amber': { top: ['Cardamom'], heart: ['Cedarwood', 'Patchouli'], base: ['Amber', 'Musk'] },
  Floral: { top: ['Mandarin'], heart: ['Tuberose', 'Jasmine'], base: ['White Musk'] },
  Oriental: { top: ['Cinnamon'], heart: ['Amber', 'Benzoin'], base: ['Vanilla', 'Oud'] },
  'Citrus & Aromatic': { top: ['Bergamot', 'Lemon'], heart: ['Lavender'], base: ['Vetiver'] },
  'Fresh & Aquatic': { top: ['Sea Notes', 'Grapefruit'], heart: ['Water Lily'], base: ['Musk'] },
  Gourmand: { top: ['Bergamot'], heart: ['Caramel'], base: ['Tonka Bean', 'Vanilla'] },
}

const extraConcepts: ProductConcept[] = extraNames.map((name, index) => {
  const family = pick(families, random)
  const brandOptions = ['maison-noir', 'ombre-rare', 'villa-ambrette', 'nord-and-noble', 'lumiere-privee']
  const brandNames: Record<string, string> = {
    'maison-noir': 'Maison Noir',
    'ombre-rare': 'Ombre Rare',
    'villa-ambrette': 'Villa Ambrette',
    'nord-and-noble': 'Nord & Noble',
    'lumiere-privee': 'Lumière Privée',
  }
  const brandSlug = pick(brandOptions, random)
  return {
    name,
    brand: brandNames[brandSlug] as string,
    brandSlug,
    family,
    category: pick(['For Her', 'For Him', 'Unisex'], random),
    concentration: pick(['Eau de Parfum', 'Eau de Toilette', 'Parfum'], random),
    shortDescription: `A ${family.toLowerCase()} composition built for the exacting few.`,
    description: `${name} explores the ${family.toLowerCase()} family with a modern, restrained hand — designed to feel personal rather than performative, and to age gracefully across a wear.`,
    notes: noteBank[family],
    tags: [family.split(' ')[0]?.toLowerCase() ?? 'signature'],
    isNew: index % 5 === 0,
    collectionSlugs: [pick(['signature', 'travel', 'gifts'], random)],
  }
})

const allConcepts = [...concepts, ...extraConcepts]

export const products: Product[] = allConcepts.map((concept, index) => {
  const slug = concept.name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  const basePrice = randomInt(120, 320, random)
  const images = pickMany(bottleImages, 3, random)

  return {
    id: `prod-${index + 1}`,
    slug,
    name: concept.name,
    brand: concept.brand,
    brandSlug: concept.brandSlug,
    family: concept.family,
    category: concept.category,
    concentration: concept.concentration,
    description: concept.description,
    shortDescription: concept.shortDescription,
    notes: concept.notes,
    images: images.length > 0 ? images : [bottleImages[0] as string],
    variants: [30, 50, 100].map((sizeMl) => ({
      id: `${slug}-${sizeMl}ml`,
      sizeMl,
      price: Math.round(basePrice * (sizeMl / 50)),
      compareAtPrice: random() > 0.75 ? Math.round(basePrice * (sizeMl / 50) * 1.15) : undefined,
      sku: `MN-${index + 1}-${sizeMl}`,
      inStock: random() > 0.08,
    })),
    rating: randomFloat(3.8, 5, 1, random),
    reviewCount: randomInt(6, 240, random),
    reviews: buildReviews(randomInt(2, 4, random)),
    tags: concept.tags,
    isNew: concept.isNew ?? false,
    isBestSeller: concept.isBestSeller ?? false,
    isLimited: concept.isLimited ?? false,
    collectionSlugs: concept.collectionSlugs,
  }
})
