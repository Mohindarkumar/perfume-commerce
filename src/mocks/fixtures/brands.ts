import { heroPhotos } from '@/mocks/generators/unsplashImages'

export interface Brand {
  slug: string
  name: string
  tagline: string
  description: string
  heroImage: string
  founded: number
  origin: string
}

export const brands: Brand[] = [
  {
    slug: 'maison-noir',
    name: 'Maison Noir',
    tagline: 'The house atelier',
    description:
      'Founded on the belief that fragrance is architecture for the skin, Maison Noir composes rare accords in small, numbered batches.',
    heroImage: heroPhotos[0]!,
    founded: 2011,
    origin: 'Grasse, France',
  },
  {
    slug: 'ombre-rare',
    name: 'Ombre Rare',
    tagline: 'Shadows worth chasing',
    description:
      'Ombre Rare specializes in deep, resinous compositions built around rare oud and smoked woods.',
    heroImage: heroPhotos[3]!,
    founded: 2016,
    origin: 'Dubai, UAE',
  },
  {
    slug: 'villa-ambrette',
    name: 'Villa Ambrette',
    tagline: 'Gardens, bottled',
    description:
      'A floral-forward house drawing from Mediterranean botanicals and sun-warmed citrus groves.',
    heroImage: heroPhotos[8]!,
    founded: 2018,
    origin: 'Florence, Italy',
  },
  {
    slug: 'nord-and-noble',
    name: 'Nord & Noble',
    tagline: 'Cold light, warm skin',
    description:
      'Scandinavian minimalism meets aquatic and aromatic accords, designed for clarity and restraint.',
    heroImage: heroPhotos[2]!,
    founded: 2020,
    origin: 'Copenhagen, Denmark',
  },
  {
    slug: 'lumiere-privee',
    name: 'Lumière Privée',
    tagline: 'Private light',
    description:
      'An independent perfumer collective producing gourmand and amber compositions in extremely limited runs.',
    heroImage: heroPhotos[4]!,
    founded: 2019,
    origin: 'Paris, France',
  },
]
