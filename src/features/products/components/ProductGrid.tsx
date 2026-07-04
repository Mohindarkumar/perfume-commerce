import { Link } from 'react-router-dom'
import { PackageSearch } from 'lucide-react'
import type { Product } from '@/types/product'
import type { ViewMode } from '@/store/slices/filterUiSlice'
import { ProductCard } from '@/features/products/components/ProductCard'
import { ProductListRow } from '@/features/products/components/ProductListRow'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { ROUTES } from '@/routes/paths'
import { cn } from '@/lib/utils'

export function ProductGrid({
  products,
  isLoading,
  viewMode,
}: {
  products: Product[] | undefined
  isLoading: boolean
  viewMode: ViewMode
}) {
  if (isLoading) {
    return (
      <div
        className={cn(
          'grid gap-6',
          viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1',
        )}
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <PackageSearch className="size-8 text-text-muted opacity-40" aria-hidden />
        <p className="text-sm text-text-muted">No fragrances match these filters.</p>
        <Link to={ROUTES.shop} className="text-sm text-accent hover:underline">
          Clear filters and browse all
        </Link>
      </div>
    )
  }

  if (viewMode === 'list') {
    return (
      <RevealGroup className="flex flex-col divide-y divide-border" viewportAmount={0.05}>
        {products.map((product) => (
          <RevealItem key={product.id}>
            <ProductListRow product={product} />
          </RevealItem>
        ))}
      </RevealGroup>
    )
  }

  return (
    <RevealGroup className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-3" viewportAmount={0.05}>
      {products.map((product) => (
        <RevealItem key={product.id}>
          <ProductCard product={product} />
        </RevealItem>
      ))}
    </RevealGroup>
  )
}
