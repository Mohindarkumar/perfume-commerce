import { useQuery } from '@tanstack/react-query'
import { Clock } from 'lucide-react'
import { getProductsByIds } from '@/mocks/handlers/products'
import { useAppSelector } from '@/store/hooks'
import { ProductCard } from '@/features/products/components/ProductCard'
import { SkeletonCard } from '@/components/ui/Skeleton'

export function RecentlyViewedPage() {
  const productIds = useAppSelector((state) => state.recentlyViewed.productIds)
  const { data: products, isLoading } = useQuery({
    queryKey: ['recently-viewed-account', productIds],
    queryFn: () => getProductsByIds(productIds),
    enabled: productIds.length > 0,
  })

  if (productIds.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <Clock className="size-8 text-text-muted opacity-40" />
        <p className="text-sm text-text-muted">Fragrances you view will appear here.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-6 font-display text-xl text-text">Recently Viewed</h2>
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
          : products?.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  )
}
