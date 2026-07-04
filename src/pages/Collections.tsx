import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getCollections } from '@/mocks/handlers/content'
import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function CollectionsPage() {
  const { data: collections, isLoading } = useQuery({
    queryKey: ['collections'],
    queryFn: getCollections,
  })

  return (
    <>
      <PageHero kicker="Collections" title="Curated by mood, not just category." image={heroPhotos[7]!} />
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <RevealGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {collections?.map((collection) => (
              <RevealItem key={collection.slug}>
                <Link to={`/collections/${collection.slug}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-lg">
                    <img
                      src={collection.heroImage}
                      alt={collection.name}
                      className="size-full object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-text group-hover:text-accent">
                    {collection.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{collection.description}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </section>
    </>
  )
}
