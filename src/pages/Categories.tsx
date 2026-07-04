import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getCategories } from '@/mocks/handlers/content'
import { PageHero } from '@/components/layout/PageHero'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function CategoriesPage() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  })
  const topLevel = categories?.filter((category) => !category.parent)

  return (
    <>
      <PageHero
        kicker="Categories"
        title="Shop by wardrobe."
        image={heroPhotos[6]!}
      />
      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <RevealGroup className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {topLevel?.map((category) => (
              <RevealItem key={category.slug}>
                <Link to={`/categories/${category.slug}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-lg">
                    <img
                      src={category.heroImage}
                      alt={category.name}
                      className="size-full object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-text group-hover:text-accent">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{category.description}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </section>
    </>
  )
}
