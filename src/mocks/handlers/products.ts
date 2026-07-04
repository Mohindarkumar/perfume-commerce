import { products } from '@/mocks/fixtures/products'
import { sleep } from '@/lib/utils'
import type { Product } from '@/types/product'

const MOCK_LATENCY_MS = 500

export interface ProductFilters {
  categories?: Array<Product['category']>
  families?: Array<Product['family']>
  brandSlugs?: string[]
  collectionSlug?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'best-selling'
  page?: number
  pageSize?: number
}

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// TRACK2: replace body with `apiClient.get('/products', { params: filters })`
export async function getProducts(filters: ProductFilters = {}): Promise<PaginatedResult<Product>> {
  await sleep(MOCK_LATENCY_MS)

  let result = [...products]

  if (filters.categories?.length) {
    result = result.filter((p) => filters.categories?.includes(p.category))
  }
  if (filters.families?.length) {
    result = result.filter((p) => filters.families?.includes(p.family))
  }
  if (filters.brandSlugs?.length) {
    result = result.filter((p) => filters.brandSlugs?.includes(p.brandSlug))
  }
  if (filters.collectionSlug) {
    result = result.filter((p) => p.collectionSlugs.includes(filters.collectionSlug as string))
  }
  if (filters.search) {
    const query = filters.search.toLowerCase()
    result = result.filter(
      (p) => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query),
    )
  }
  if (filters.minPrice !== undefined) {
    result = result.filter((p) => (p.variants[0]?.price ?? 0) >= (filters.minPrice as number))
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => (p.variants[0]?.price ?? 0) <= (filters.maxPrice as number))
  }

  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0))
      break
    case 'price-desc':
      result.sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0))
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'best-selling':
      result.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller))
      break
    case 'newest':
      result.sort((a, b) => Number(b.isNew) - Number(a.isNew))
      break
    default:
      break
  }

  const page = filters.page ?? 1
  const pageSize = filters.pageSize ?? 12
  const start = (page - 1) * pageSize
  const items = result.slice(start, start + pageSize)

  return {
    items,
    total: result.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(result.length / pageSize)),
  }
}

// TRACK2: replace body with `apiClient.get(`/products/${slug}`)`
export async function getProductBySlug(slug: string): Promise<Product | null> {
  await sleep(MOCK_LATENCY_MS)
  return products.find((p) => p.slug === slug) ?? null
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  await sleep(300)
  return products.filter((p) => ids.includes(p.id))
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await sleep(MOCK_LATENCY_MS)
  return products.filter((p) => p.isBestSeller).slice(0, 8)
}

export async function getNewArrivals(): Promise<Product[]> {
  await sleep(MOCK_LATENCY_MS)
  return products.filter((p) => p.isNew).slice(0, 8)
}

export async function getRelatedProducts(product: Product): Promise<Product[]> {
  await sleep(400)
  return products
    .filter((p) => p.id !== product.id && p.family === product.family)
    .slice(0, 4)
}
