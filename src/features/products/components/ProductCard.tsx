import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react'
import type { Product } from '@/types/product'
import { Badge } from '@/components/ui/Badge'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleWishlistItem } from '@/store/slices/wishlistSlice'
import { addItem } from '@/store/slices/cartSlice'
import { openModal } from '@/store/slices/uiSlice'
import { useToast } from '@/components/ui/Toast'
import { formatPrice, cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false)
  const dispatch = useAppDispatch()
  const { showToast } = useToast()
  const isWishlisted = useAppSelector((state) => state.wishlist.productIds.includes(product.id))
  const prefersReducedMotion = useReducedMotion()

  const primaryVariant = product.variants[0]
  const primaryImage = product.images[0]
  const secondaryImage = product.images[1] ?? primaryImage

  function handleAddToCart() {
    if (!primaryVariant) return
    dispatch(
      addItem({
        id: `${product.id}-${primaryVariant.id}`,
        productId: product.id,
        variantId: primaryVariant.id,
        name: product.name,
        variantLabel: `${primaryVariant.sizeMl}ml`,
        image: primaryImage ?? '',
        unitPrice: primaryVariant.price,
      }),
    )
    showToast({ variant: 'success', title: 'Added to bag', description: product.name })
  }

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col"
    >
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden rounded-lg bg-surface-raised">
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
          {product.isNew && <Badge variant="accent">New</Badge>}
          {product.isBestSeller && <Badge variant="outline">Bestseller</Badge>}
          {product.isLimited && <Badge variant="neutral">Limited</Badge>}
        </div>
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault()
              dispatch(toggleWishlistItem(product.id))
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={isWishlisted}
            className="flex size-9 items-center justify-center rounded-full bg-surface/80 text-text backdrop-blur-sm transition-transform duration-300 hover:scale-105"
          >
            <Heart className={cn('size-4', isWishlisted && 'fill-highlight text-highlight')} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault()
              dispatch(openModal({ id: 'quick-view', props: { slug: product.slug } }))
            }}
            aria-label="Quick view"
            className="flex size-9 items-center justify-center rounded-full bg-surface/80 text-text opacity-0 backdrop-blur-sm transition-all duration-300 hover:scale-105 group-hover:opacity-100"
          >
            <Eye className="size-4" />
          </button>
        </div>

        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.img
            src={primaryImage}
            alt={product.name}
            animate={{ opacity: isHovered && !prefersReducedMotion ? 0 : 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 size-full object-cover"
          />
          <motion.img
            src={secondaryImage}
            alt=""
            aria-hidden
            animate={{ opacity: isHovered && !prefersReducedMotion ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 size-full scale-105 object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-accent-sweep)] opacity-0 transition-opacity duration-700 group-hover:opacity-40"
          />
        </div>

        <motion.div
          initial={false}
          animate={{ y: isHovered && !prefersReducedMotion ? 0 : 12, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-3 bottom-3 z-10"
        >
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault()
              handleAddToCart()
            }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-xs font-medium uppercase tracking-widest text-primary-foreground shadow-elevated"
          >
            <ShoppingBag className="size-3.5" />
            Quick Add
          </button>
        </motion.div>
      </Link>

      <div className="mt-4 flex flex-col gap-1">
        <p className="text-xs uppercase tracking-widest text-text-muted">{product.brand}</p>
        <Link to={`/product/${product.slug}`} className="font-display text-lg text-text hover:text-accent">
          {product.name}
        </Link>
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <Star className="size-3 fill-accent text-accent" />
          {product.rating.toFixed(1)} ({product.reviewCount})
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm font-medium text-text">
            {formatPrice(primaryVariant?.price ?? 0)}
          </span>
          {primaryVariant?.compareAtPrice && (
            <span className="text-xs text-text-muted line-through">
              {formatPrice(primaryVariant.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
