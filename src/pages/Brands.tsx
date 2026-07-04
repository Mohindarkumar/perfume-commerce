import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getBrands } from '@/mocks/handlers/content'
import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { SkeletonText } from '@/components/ui/Skeleton'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function BrandsPage() {
  const { data: brands, isLoading } = useQuery({ queryKey: ['brands'], queryFn: getBrands })

  return (
    <>
      <PageHero kicker="Brands" title="Independent houses, one destination." image={heroPhotos[10]!} />
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        {isLoading ? (
          <SkeletonText lines={6} />
        ) : (
          <RevealGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {brands?.map((brand) => (
              <RevealItem key={brand.slug}>
                <Link
                  to={`/brands/${brand.slug}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-border"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={brand.heroImage}
                      alt={brand.name}
                      className="size-full object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-text group-hover:text-accent">{brand.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-widest text-text-muted">{brand.tagline}</p>
                    <p className="mt-3 text-sm text-text-muted">{brand.description}</p>
                    <p className="mt-4 text-xs text-text-muted">
                      {brand.origin} · Est. {brand.founded}
                    </p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </section>
    </>
  )
}
