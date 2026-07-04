import type { Category, Collection } from '@/types/content'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export const collections: Collection[] = [
  {
    slug: 'signature',
    name: 'Signature Line',
    description: 'The compositions that define each house — reliable, wearable, unforgettable.',
    heroImage: heroPhotos[1]!,
  },
  {
    slug: 'rare',
    name: 'Rare & Limited',
    description: 'Small-batch releases built around scarce raw materials. Once gone, gone for good.',
    heroImage: heroPhotos[5]!,
  },
  {
    slug: 'travel',
    name: 'Travel Editions',
    description: 'Compact formats engineered for carry-on life, without compromising the composition.',
    heroImage: heroPhotos[6]!,
  },
  {
    slug: 'gifts',
    name: 'Gift Sets',
    description: 'Curated pairings and discovery sets, wrapped and ready to give.',
    heroImage: heroPhotos[7]!,
  },
  {
    slug: 'winter-atelier',
    name: 'The Winter Atelier',
    description: 'A seasonal capsule of dense, resinous compositions for the coldest months.',
    heroImage: heroPhotos[3]!,
  },
]

export const categories: Category[] = [
  {
    slug: 'for-her',
    name: 'For Her',
    description: 'Compositions curated for the feminine wardrobe, from powdery florals to bold ambers.',
    heroImage: heroPhotos[1]!,
  },
  {
    slug: 'for-him',
    name: 'For Him',
    description: 'Grounded woods, sharp citrus, and confident ambers built for the masculine wardrobe.',
    heroImage: heroPhotos[4]!,
  },
  {
    slug: 'unisex',
    name: 'Unisex',
    description: 'Genderless fragrance designed to be worn on skin, not on a category label.',
    heroImage: heroPhotos[2]!,
  },
  {
    slug: 'for-her-eau-de-parfum',
    name: 'Eau de Parfum',
    description: 'Higher concentration formulations with extended longevity.',
    heroImage: heroPhotos[0]!,
    parent: 'for-her',
  },
  {
    slug: 'for-her-body-mist',
    name: 'Body Mist',
    description: 'Lighter, layerable formulations for everyday wear.',
    heroImage: heroPhotos[8]!,
    parent: 'for-her',
  },
  {
    slug: 'for-him-eau-de-parfum',
    name: 'Eau de Parfum',
    description: 'Higher concentration formulations with extended longevity.',
    heroImage: heroPhotos[3]!,
    parent: 'for-him',
  },
  {
    slug: 'for-him-aftershave',
    name: 'Aftershave',
    description: 'Soothing, lightly scented formulations for post-shave care.',
    heroImage: heroPhotos[5]!,
    parent: 'for-him',
  },
]
