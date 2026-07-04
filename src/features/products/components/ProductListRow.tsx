import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import type { Product } from '@/types/product'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleWishlistItem } from '@/store/slices/wishlistSlice'
import { formatPrice, cn } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export function ProductListRow({ product }: { product: Product }) {
  const dispatch = useAppDispatch()
  const isWishlisted = useAppSelector((state) => state.wishlist.productIds.includes(product.id))
  const primaryVariant = product.variants[0]

  return (
    <Link to={`/product/${product.slug}`} className="group flex gap-6 py-6">
      <div className="size-32 shrink-0 overflow-hidden rounded-md bg-surface-raised sm:size-40">
        <img src={product.images[0]} alt={product.name} className="size-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <div className="flex flex-wrap gap-1.5">
          {product.isNew && <Badge variant="accent">New</Badge>}
          {product.isBestSeller && <Badge variant="outline">Bestseller</Badge>}
        </div>
        <p className="mt-2 text-xs uppercase tracking-widest text-text-muted">{product.brand}</p>
        <p className="font-display text-xl text-text group-hover:text-accent">{product.name}</p>
        <p className="mt-1 line-clamp-1 text-sm text-text-muted">{product.shortDescription}</p>
        <div className="mt-2 flex items-center gap-1 text-xs text-text-muted">
          <Star className="size-3 fill-accent text-accent" />
          {product.rating.toFixed(1)} ({product.reviewCount})
        </div>
      </div>
      <div className="flex flex-col items-end justify-center gap-3">
        <span className="text-base font-medium text-text">{formatPrice(primaryVariant?.price ?? 0)}</span>
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault()
            dispatch(toggleWishlistItem(product.id))
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="rounded-full p-2 text-text-muted transition-colors hover:bg-hover"
        >
          <Heart className={cn('size-5', isWishlisted && 'fill-highlight text-highlight')} />
        </button>
      </div>
    </Link>
  )
}
