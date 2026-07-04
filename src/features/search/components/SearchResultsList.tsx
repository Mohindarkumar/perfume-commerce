import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, HelpCircle, PackageSearch, Search } from 'lucide-react'
import type { SearchResult } from '@/lib/search/searchIndex'
import { highlightMatch } from '@/lib/search/searchIndex'
import { Skeleton } from '@/components/ui/Skeleton'

const typeIcons = {
  product: PackageSearch,
  blog: FileText,
  faq: HelpCircle,
} as const

const typeLabels = {
  product: 'Fragrance',
  blog: 'Journal',
  faq: 'Help Center',
} as const

function HighlightedText({ text, query }: { text: string; query: string }) {
  const highlight = highlightMatch(text, query)
  if (!highlight) return <>{text}</>
  return (
    <>
      {highlight.before}
      <mark className="bg-accent/30 text-text">{highlight.match}</mark>
      {highlight.after}
    </>
  )
}

export function SearchResultsList({
  query,
  results,
  isIndexing,
  onNavigate,
}: {
  query: string
  results: SearchResult[]
  isIndexing: boolean
  onNavigate: () => void
}) {
  if (!query.trim()) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center text-text-muted">
        <Search className="size-8 opacity-40" aria-hidden />
        <p className="text-sm">Search fragrances, notes, journal entries, and help articles.</p>
      </div>
    )
  }

  if (isIndexing) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex items-center gap-4">
            <Skeleton className="size-12 shrink-0 rounded-md" />
            <div className="flex-1">
              <Skeleton className="mb-2 h-4 w-1/2" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center text-text-muted">
        <PackageSearch className="size-8 opacity-40" aria-hidden />
        <p className="text-sm">No results for "{query}". Try a different note or name.</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col divide-y divide-border">
      {results.map((result, index) => {
        const Icon = typeIcons[result.document.type]
        return (
          <motion.li
            key={result.document.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={result.document.url}
              onClick={onNavigate}
              className="flex items-center gap-4 py-4 transition-colors hover:bg-hover"
            >
              {result.document.image ? (
                <img
                  src={result.document.image}
                  alt=""
                  className="size-12 shrink-0 rounded-md object-cover"
                />
              ) : (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-surface-raised">
                  <Icon className="size-5 text-text-muted" aria-hidden />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-text">
                  <HighlightedText text={result.document.title} query={query} />
                </p>
                <p className="truncate text-xs text-text-muted">
                  {typeLabels[result.document.type]}
                  {result.document.subtitle ? ` · ${result.document.subtitle}` : ''}
                </p>
              </div>
            </Link>
          </motion.li>
        )
      })}
    </ul>
  )
}
