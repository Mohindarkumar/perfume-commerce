import { useQuery } from '@tanstack/react-query'
import { Heart } from 'lucide-react'
import { getProductsByIds } from '@/mocks/handlers/products'
import { useAppSelector } from '@/store/hooks'
import { ProductCard } from '@/features/products/components/ProductCard'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { LinkButton } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'

export function WishlistPage() {
  const productIds = useAppSelector((state) => state.wishlist.productIds)

  const { data: products, isLoading } = useQuery({
    queryKey: ['wishlist-products', productIds],
    queryFn: () => getProductsByIds(productIds),
    enabled: productIds.length > 0,
  })

  if (productIds.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-24 text-center">
        <Heart className="size-8 text-text-muted opacity-40" aria-hidden />
        <h1 className="font-display text-2xl text-text">Your wishlist is empty</h1>
        <p className="text-sm text-text-muted">Save fragrances you love to find them here later.</p>
        <LinkButton to={ROUTES.shop} showArrow>
          Browse Fragrances
        </LinkButton>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
      <h1 className="mb-10 font-display text-3xl text-text">Your Wishlist</h1>
      {isLoading ? (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : (
        <RevealGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {products?.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </div>
  )
}
