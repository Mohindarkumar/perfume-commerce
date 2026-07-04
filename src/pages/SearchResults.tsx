import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useSearch } from '@/lib/search/useSearch'
import { SearchResultsList } from '@/features/search/components/SearchResultsList'
import type { SearchDocumentType } from '@/lib/search/searchIndex'
import { cn } from '@/lib/utils'

const typeFilters: Array<{ value: SearchDocumentType | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'product', label: 'Fragrances' },
  { value: 'blog', label: 'Journal' },
  { value: 'faq', label: 'Help Center' },
]

export function SearchResultsPage() {
  const [searchParams] = useSearchParams()
  const { query, setQuery, results, isIndexing } = useSearch()
  const [activeType, setActiveType] = useState<SearchDocumentType | 'all'>('all')

  useEffect(() => {
    const initialQuery = searchParams.get('q')
    if (initialQuery) setQuery(initialQuery)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const filteredResults = useMemo(
    () => (activeType === 'all' ? results : results.filter((r) => r.document.type === activeType)),
    [results, activeType],
  )

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-6 font-display text-3xl text-text">Search</h1>

      <div className="mb-6 flex items-center gap-3 rounded-full border border-border-strong px-5 py-3">
        <Search className="size-5 text-text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search fragrances, notes, journal…"
          aria-label="Search"
          className="flex-1 bg-transparent text-base text-text placeholder:text-text-muted focus:outline-none"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {typeFilters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveType(filter.value)}
            className={cn(
              'rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors',
              activeType === filter.value
                ? 'border-transparent bg-primary text-primary-foreground'
                : 'border-border-strong text-text-muted hover:border-accent hover:text-text',
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <SearchResultsList
        query={query}
        results={filteredResults}
        isIndexing={isIndexing}
        onNavigate={() => undefined}
      />
    </div>
  )
}
