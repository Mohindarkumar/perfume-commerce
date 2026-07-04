export type FragranceFamily =
  | 'Woody & Amber'
  | 'Floral'
  | 'Oriental'
  | 'Citrus & Aromatic'
  | 'Fresh & Aquatic'
  | 'Gourmand'

export interface FragranceNotes {
  top: string[]
  heart: string[]
  base: string[]
}

export interface ProductVariant {
  id: string
  sizeMl: number
  price: number
  compareAtPrice?: number
  sku: string
  inStock: boolean
}

export interface ProductReview {
  id: string
  author: string
  avatar: string
  rating: number
  title: string
  body: string
  date: string
  verified: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  brandSlug: string
  family: FragranceFamily
  category: 'For Her' | 'For Him' | 'Unisex'
  concentration: 'Eau de Parfum' | 'Eau de Toilette' | 'Parfum' | 'Body Mist'
  description: string
  shortDescription: string
  notes: FragranceNotes
  images: string[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  reviews: ProductReview[]
  tags: string[]
  isNew: boolean
  isBestSeller: boolean
  isLimited: boolean
  collectionSlugs: string[]
}
