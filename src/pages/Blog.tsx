import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getBlogPosts } from '@/mocks/handlers/content'
import { PageHero } from '@/components/layout/PageHero'
import { BlogCard } from '@/features/blog/components/BlogCard'
import { SkeletonCard } from '@/components/ui/Skeleton'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function BlogPage() {
  const { data: posts, isLoading } = useQuery({ queryKey: ['blog-posts'], queryFn: getBlogPosts })
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(() => {
    if (!posts) return ['All']
    return ['All', ...Array.from(new Set(posts.map((post) => post.category)))]
  }, [posts])

  const filteredPosts = posts?.filter(
    (post) => activeCategory === 'All' || post.category === activeCategory,
  )

  return (
    <>
      <PageHero
        kicker="Journal"
        title="Notes from the atelier."
        description="Craft, sourcing, and the occasional detour into perfumery history."
        image={heroPhotos[9]!}
      />

      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                'rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors',
                activeCategory === category
                  ? 'border-transparent bg-primary text-primary-foreground'
                  : 'border-border-strong text-text-muted hover:border-accent hover:text-text',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : filteredPosts?.length === 0 ? (
          <p className="py-16 text-center text-sm text-text-muted">No journal entries in this category yet.</p>
        ) : (
          <RevealGroup className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3" viewportAmount={0.1}>
            {filteredPosts?.map((post) => (
              <RevealItem key={post.id}>
                <BlogCard post={post} />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </section>
    </>
  )
}
