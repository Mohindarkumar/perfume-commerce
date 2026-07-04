import { useQuery } from '@tanstack/react-query'
import { getFeaturedProducts } from '@/mocks/handlers/products'
import { ProductCard } from '@/features/products/components/ProductCard'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'

export function FeaturedProducts() {
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['featured-products'],
    queryFn: getFeaturedProducts,
  })

  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
      <RevealGroup className="mb-12 flex flex-col items-center text-center" viewportAmount={0.4}>
        <RevealItem>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">Best Sellers</p>
        </RevealItem>
        <RevealItem>
          <h2 className="font-display text-4xl text-text">The Signature Edit</h2>
        </RevealItem>
      </RevealGroup>

      {isError ? (
        <p className="text-center text-sm text-text-muted">
          We couldn't load featured fragrances right now. Please try again shortly.
        </p>
      ) : (
        <RevealGroup className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4" viewportAmount={0.1}>
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex flex-col gap-4">
                  <SkeletonCard />
                </div>
              ))
            : products?.map((product) => (
                <RevealItem key={product.id}>
                  <ProductCard product={product} />
                </RevealItem>
              ))}
        </RevealGroup>
      )}

      <div className="mt-14 flex justify-center">
        <LinkButton to={ROUTES.shop} variant="outline" showArrow>
          View All Fragrances
        </LinkButton>
      </div>
    </section>
  )
}
