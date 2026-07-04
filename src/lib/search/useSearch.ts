import { useEffect, useRef, useState } from 'react'
import { getSearchIndex, searchDocuments, type SearchResult } from '@/lib/search/searchIndex'

const DEBOUNCE_MS = 200

export interface UseSearchResult {
  query: string
  setQuery: (query: string) => void
  results: SearchResult[]
  isIndexing: boolean
}

export function useSearch(): UseSearchResult {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [isIndexing, setIsIndexing] = useState(true)
  const [results, setResults] = useState<SearchResult[]>([])
  const indexRef = useRef<Awaited<ReturnType<typeof getSearchIndex>> | null>(null)

  useEffect(() => {
    let cancelled = false
    getSearchIndex().then((handle) => {
      if (cancelled) return
      indexRef.current = handle
      setIsIndexing(false)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS)
    return () => window.clearTimeout(timeout)
  }, [query])

  useEffect(() => {
    if (isIndexing || !indexRef.current || !debouncedQuery.trim()) {
      setResults([])
      return
    }
    setResults(searchDocuments(indexRef.current, debouncedQuery))
  }, [debouncedQuery, isIndexing])

  return { query, setQuery, results, isIndexing }
}
