import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Search, LifeBuoy, Truck, CreditCard, Package, MessageSquare } from 'lucide-react'
import { getFaqs } from '@/mocks/handlers/content'
import { useSearch } from '@/lib/search/useSearch'
import { SearchResultsList } from '@/features/search/components/SearchResultsList'
import { SkeletonText } from '@/components/ui/Skeleton'
import { ROUTES } from '@/routes/paths'

const categories = [
  { label: 'Orders & Shipping', icon: Truck },
  { label: 'Returns & Refunds', icon: Package },
  { label: 'Payments', icon: CreditCard },
  { label: 'Product Info', icon: LifeBuoy },
]

export function HelpPage() {
  const { query, setQuery, results, isIndexing } = useSearch()
  const { data: faqs, isLoading } = useQuery({ queryKey: ['faqs'], queryFn: getFaqs })
  const faqResults = useMemo(() => results.filter((r) => r.document.type === 'faq'), [results])

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Help Center</p>
        <h1 className="font-display text-4xl text-text">How can we help?</h1>
      </div>

      <div className="mb-4 flex items-center gap-3 rounded-full border border-border-strong px-5 py-3">
        <Search className="size-5 text-text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search help articles…"
          aria-label="Search help articles"
          className="flex-1 bg-transparent text-base text-text placeholder:text-text-muted focus:outline-none"
        />
      </div>

      {query.trim() ? (
        <SearchResultsList query={query} results={faqResults} isIndexing={isIndexing} onNavigate={() => undefined} />
      ) : (
        <>
          <div className="my-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((category) => (
              <div
                key={category.label}
                className="flex flex-col items-center gap-2 rounded-lg border border-border p-5 text-center"
              >
                <category.icon className="size-5 text-accent" />
                <p className="text-xs font-medium text-text">{category.label}</p>
              </div>
            ))}
          </div>

          <h2 className="mb-4 font-display text-xl text-text">Popular Articles</h2>
          {isLoading ? (
            <SkeletonText lines={5} />
          ) : (
            <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
              {faqs?.slice(0, 6).map((faq) => (
                <li key={faq.id} className="p-4">
                  <Link to={`${ROUTES.faqs}#${faq.id}`} className="text-sm text-text hover:text-accent">
                    {faq.question}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 flex items-center justify-between rounded-lg bg-surface-raised p-6">
            <div className="flex items-center gap-3">
              <MessageSquare className="size-5 text-accent" />
              <p className="text-sm text-text">Can't find what you're looking for?</p>
            </div>
            <Link to={ROUTES.ticketSupport} className="text-sm text-accent hover:underline">
              Submit a Ticket
            </Link>
          </div>
        </>
      )}
    </div>
  )
}
