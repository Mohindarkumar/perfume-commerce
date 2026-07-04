import { blogPosts } from '@/mocks/fixtures/blog'
import { faqs } from '@/mocks/fixtures/faqs'
import { brands } from '@/mocks/fixtures/brands'
import { collections, categories } from '@/mocks/fixtures/collections'
import { testimonials, storeLocations } from '@/mocks/fixtures/testimonials'
import { sleep } from '@/lib/utils'

const MOCK_LATENCY_MS = 450

export async function getBlogPosts() {
  await sleep(MOCK_LATENCY_MS)
  return blogPosts
}

export async function getBlogPostBySlug(slug: string) {
  await sleep(MOCK_LATENCY_MS)
  return blogPosts.find((post) => post.slug === slug) ?? null
}

export async function getFaqs() {
  await sleep(300)
  return faqs
}

export async function getBrands() {
  await sleep(MOCK_LATENCY_MS)
  return brands
}

export async function getBrandBySlug(slug: string) {
  await sleep(MOCK_LATENCY_MS)
  return brands.find((brand) => brand.slug === slug) ?? null
}

export async function getCollections() {
  await sleep(MOCK_LATENCY_MS)
  return collections
}

export async function getCollectionBySlug(slug: string) {
  await sleep(MOCK_LATENCY_MS)
  return collections.find((collection) => collection.slug === slug) ?? null
}

export async function getCategories() {
  await sleep(MOCK_LATENCY_MS)
  return categories
}

export async function getCategoryBySlug(slug: string) {
  await sleep(MOCK_LATENCY_MS)
  return categories.find((category) => category.slug === slug) ?? null
}

export async function getTestimonials() {
  await sleep(300)
  return testimonials
}

export async function getStoreLocations() {
  await sleep(300)
  return storeLocations
}
