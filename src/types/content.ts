export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string
  author: string
  authorAvatar: string
  publishedAt: string
  readMinutes: number
  category: string
  tags: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  category: string
}

export interface Collection {
  slug: string
  name: string
  description: string
  heroImage: string
}

export interface Category {
  slug: string
  name: string
  description: string
  heroImage: string
  parent?: 'for-her' | 'for-him' | 'unisex'
}

export interface Testimonial {
  id: string
  author: string
  avatar: string
  quote: string
  rating: number
  location: string
}

export interface StoreLocation {
  id: string
  name: string
  address: string
  city: string
  country: string
  phone: string
  hours: string
  lat: number
  lng: number
}
