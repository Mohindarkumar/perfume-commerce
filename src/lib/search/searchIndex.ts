import { Document, type EnrichedDocumentSearchResults } from 'flexsearch'
import { products } from '@/mocks/fixtures/products'
import { blogPosts } from '@/mocks/fixtures/blog'
import { faqs } from '@/mocks/fixtures/faqs'

export type SearchDocumentType = 'product' | 'blog' | 'faq'

export interface SearchDocument {
  [key: string]: string
  id: string
  type: SearchDocumentType
  title: string
  subtitle: string
  description: string
  notes: string
  category: string
  url: string
  image: string
}

// Fields ordered by priority: a match on `title` outranks a match on `description`.
const FIELD_PRIORITY: Array<keyof Pick<SearchDocument, 'title' | 'subtitle' | 'notes' | 'category' | 'description'>> = [
  'title',
  'subtitle',
  'notes',
  'category',
  'description',
]

function buildDocuments(): SearchDocument[] {
  const productDocs: SearchDocument[] = products.map((product) => ({
    id: `product:${product.id}`,
    type: 'product',
    title: product.name,
    subtitle: product.brand,
    description: product.shortDescription,
    notes: [...product.notes.top, ...product.notes.heart, ...product.notes.base].join(' '),
    category: product.category,
    url: `/product/${product.slug}`,
    image: product.images[0] ?? '',
  }))

  const blogDocs: SearchDocument[] = blogPosts.map((post) => ({
    id: `blog:${post.id}`,
    type: 'blog',
    title: post.title,
    subtitle: post.category,
    description: post.excerpt,
    notes: '',
    category: post.category,
    url: `/blog/${post.slug}`,
    image: post.coverImage,
  }))

  const faqDocs: SearchDocument[] = faqs.map((faq) => ({
    id: `faq:${faq.id}`,
    type: 'faq',
    title: faq.question,
    subtitle: faq.category,
    description: faq.answer,
    notes: '',
    category: faq.category,
    url: `/faqs#${faq.id}`,
    image: '',
  }))

  return [...productDocs, ...blogDocs, ...faqDocs]
}

interface SearchIndexHandle {
  index: Document<SearchDocument, false>
  documents: Map<string, SearchDocument>
}

let indexHandlePromise: Promise<SearchIndexHandle> | null = null

// Built once on first search-open, then reused for every subsequent query.
export function getSearchIndex(): Promise<SearchIndexHandle> {
  if (!indexHandlePromise) {
    indexHandlePromise = new Promise((resolve) => {
      const documents = buildDocuments()
      const index = new Document<SearchDocument, false>({
        document: {
          id: 'id',
          store: true,
          index: [
            { field: 'title', tokenize: 'forward' },
            { field: 'subtitle', tokenize: 'forward' },
            { field: 'notes', tokenize: 'forward' },
            { field: 'category', tokenize: 'forward' },
            { field: 'description', tokenize: 'forward' },
          ],
        },
      })

      for (const doc of documents) {
        index.add(doc)
      }

      const documentMap = new Map(documents.map((doc) => [doc.id, doc]))
      resolve({ index, documents: documentMap })
    })
  }
  return indexHandlePromise
}

export interface SearchResult {
  document: SearchDocument
  matchedField: string
}

export function searchDocuments(handle: SearchIndexHandle, query: string, limit = 20): SearchResult[] {
  if (!query.trim()) return []

  const fieldResults: EnrichedDocumentSearchResults<SearchDocument> = handle.index.search(query, {
    enrich: true,
    limit,
  })
  const seen = new Set<string>()
  const results: SearchResult[] = []

  for (const field of FIELD_PRIORITY) {
    const group = fieldResults.find((entry) => entry.field === field)
    if (!group) continue
    for (const item of group.result) {
      const id = String(item.id)
      if (seen.has(id)) continue
      seen.add(id)
      const document = handle.documents.get(id)
      if (document) results.push({ document, matchedField: field })
    }
  }

  return results.slice(0, limit)
}

export function highlightMatch(text: string, query: string): { before: string; match: string; after: string } | null {
  if (!query.trim()) return null
  const index = text.toLowerCase().indexOf(query.toLowerCase())
  if (index === -1) return null
  return {
    before: text.slice(0, index),
    match: text.slice(index, index + query.length),
    after: text.slice(index + query.length),
  }
}
