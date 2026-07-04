import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { BlogPost } from '@/types/content'
import { ROUTES } from '@/routes/paths'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <Link to={ROUTES.blogDetails.replace(':slug', post.slug)} className="group flex flex-col gap-4">
        <div className="aspect-[4/3] overflow-hidden rounded-lg">
          <img
            src={post.coverImage}
            alt=""
            className="size-full object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-105"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-accent">{post.category}</p>
          <h3 className="mt-2 font-display text-xl text-text group-hover:text-accent">{post.title}</h3>
          <p className="mt-2 text-sm text-text-muted">{post.excerpt}</p>
          <p className="mt-3 text-xs text-text-muted">
            {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            {' · '}
            {post.readMinutes} min read
          </p>
        </div>
      </Link>
    </motion.article>
  )
}
