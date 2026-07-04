import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getBlogPostBySlug, getBlogPosts } from '@/mocks/handlers/content'
import { SkeletonText } from '@/components/ui/Skeleton'
import { BlogCard } from '@/features/blog/components/BlogCard'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { ROUTES } from '@/routes/paths'
import { LinkButton } from '@/components/ui/Button'

export function BlogDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: post, isLoading } = useQuery({
    queryKey: ['blog-post', slug],
    queryFn: () => getBlogPostBySlug(slug ?? ''),
    enabled: Boolean(slug),
  })
  const { data: allPosts } = useQuery({ queryKey: ['blog-posts'], queryFn: getBlogPosts })

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24">
        <SkeletonText lines={8} />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 py-24 text-center">
        <p className="text-sm text-text-muted">This journal entry could not be found.</p>
        <LinkButton to={ROUTES.blog} showArrow>
          Back to Journal
        </LinkButton>
      </div>
    )
  }

  const relatedPosts = allPosts?.filter((p) => p.id !== post.id).slice(0, 3) ?? []

  return (
    <article>
      <div className="relative h-[45svh] min-h-80 overflow-hidden bg-primary">
        <img src={post.coverImage} alt="" className="size-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-6 pb-12">
          <p className="mb-3 text-xs uppercase tracking-widest text-accent">{post.category}</p>
          <h1 className="font-display text-4xl text-text-inverse">{post.title}</h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-10 flex items-center gap-3 text-sm text-text-muted">
          <img src={post.authorAvatar} alt="" className="size-10 rounded-full" />
          <div>
            <p className="font-medium text-text">{post.author}</p>
            <p className="text-xs">
              {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              {' · '}
              {post.readMinutes} min read
            </p>
          </div>
        </div>

        <div className="max-w-none text-text-muted">
          <p className="text-lg leading-relaxed">{post.content}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-surface-raised px-3 py-1 text-xs text-text-muted">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="border-t border-border bg-surface-raised py-20">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
            <h2 className="mb-10 font-display text-2xl text-text">More from the Journal</h2>
            <RevealGroup className="grid grid-cols-1 gap-10 sm:grid-cols-3">
              {relatedPosts.map((related) => (
                <RevealItem key={related.id}>
                  <BlogCard post={related} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <div className="py-4 text-center">
        <Link to={ROUTES.blog} className="text-sm text-text-muted hover:text-text">
          ← Back to Journal
        </Link>
      </div>
    </article>
  )
}
