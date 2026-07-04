import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Heart, Minus, Plus, GitCompare, Star, Truck } from 'lucide-react'
import { getProductBySlug, getRelatedProducts, getProductsByIds } from '@/mocks/handlers/products'
import { ProductGallery } from '@/features/products/components/ProductGallery'
import { ReviewsList } from '@/features/products/components/ReviewsList'
import { ProductCard } from '@/features/products/components/ProductCard'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { SkeletonText } from '@/components/ui/Skeleton'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addItem } from '@/store/slices/cartSlice'
import { toggleWishlistItem } from '@/store/slices/wishlistSlice'
import { toggleCompareItem, MAX_COMPARE_ITEMS } from '@/store/slices/compareSlice'
import { recordProductView } from '@/store/slices/recentlyViewedSlice'
import { useToast } from '@/components/ui/Toast'
import { formatPrice, cn } from '@/lib/utils'

const genericQna = [
  { q: 'How many sprays should I use?', a: '2–4 sprays on pulse points is typical; this is an Eau de Parfum concentration so a little goes a long way.' },
  { q: 'Does this contain animal-derived ingredients?', a: 'No — all Maison Noir formulations are certified cruelty-free and free of animal-derived musks.' },
  { q: 'Is a sample available before I commit to a full bottle?', a: 'Yes, every order includes a complimentary sample, and discovery sets are available separately.' },
]

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const dispatch = useAppDispatch()
  const { showToast } = useToast()
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => getProductBySlug(slug ?? ''),
    enabled: Boolean(slug),
  })

  const { data: relatedProducts } = useQuery({
    queryKey: ['related-products', product?.id],
    queryFn: () => getRelatedProducts(product!),
    enabled: Boolean(product),
  })

  const recentlyViewedIds = useAppSelector((state) => state.recentlyViewed.productIds)
  const { data: recentlyViewedProducts } = useQuery({
    queryKey: ['recently-viewed', recentlyViewedIds],
    queryFn: () => getProductsByIds(recentlyViewedIds.filter((id) => id !== product?.id)),
    enabled: recentlyViewedIds.length > 0,
  })

  const isWishlisted = useAppSelector((state) =>
    product ? state.wishlist.productIds.includes(product.id) : false,
  )
  const isComparing = useAppSelector((state) =>
    product ? state.compare.productIds.includes(product.id) : false,
  )
  const compareCount = useAppSelector((state) => state.compare.productIds.length)

  useEffect(() => {
    if (product) dispatch(recordProductView(product.id))
  }, [product, dispatch])

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <SkeletonText lines={10} />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
        <p className="text-sm text-text-muted">This fragrance could not be found.</p>
      </div>
    )
  }

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]

  function handleAddToCart() {
    if (!selectedVariant || !product) return
    dispatch(
      addItem({
        id: `${product.id}-${selectedVariant.id}`,
        productId: product.id,
        variantId: selectedVariant.id,
        name: product.name,
        variantLabel: `${selectedVariant.sizeMl}ml`,
        image: product.images[0] ?? '',
        unitPrice: selectedVariant.price,
        quantity,
      }),
    )
    showToast({ variant: 'success', title: 'Added to bag', description: `${product.name} (${selectedVariant.sizeMl}ml)` })
  }

  return (
    <div>
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-12 lg:grid-cols-2 lg:px-10">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <p className="text-xs uppercase tracking-widest text-text-muted">{product.brand}</p>
          <h1 className="mt-2 font-display text-3xl text-text lg:text-4xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-1 text-sm text-text-muted">
            <Star className="size-3.5 fill-accent text-accent" />
            {product.rating.toFixed(1)} ({product.reviewCount} reviews)
          </div>

          <p className="mt-4 text-2xl font-medium text-text">{formatPrice(selectedVariant?.price ?? 0)}</p>
          <p className="mt-3 max-w-md text-sm text-text-muted">{product.shortDescription}</p>

          <div className="mt-6">
            <p className="mb-2 text-sm font-medium text-text">Size</p>
            <div className="flex gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  disabled={!variant.inStock}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40',
                    selectedVariant?.id === variant.id
                      ? 'border-transparent bg-primary text-primary-foreground'
                      : 'border-border-strong text-text hover:border-accent',
                  )}
                >
                  {variant.sizeMl}ml
                </button>
              ))}
            </div>
            {!selectedVariant?.inStock && (
              <p className="mt-2 text-xs text-error">This size is currently out of stock.</p>
            )}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-border-strong px-3 py-2">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                <Minus className="size-4 text-text-muted" />
              </button>
              <span className="w-4 text-center text-sm">{quantity}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)}>
                <Plus className="size-4 text-text-muted" />
              </button>
            </div>
            <Button className="flex-1" disabled={!selectedVariant?.inStock} onClick={handleAddToCart}>
              Add to Bag
            </Button>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => dispatch(toggleWishlistItem(product.id))}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border-strong py-2.5 text-sm text-text transition-colors hover:border-accent"
            >
              <Heart className={cn('size-4', isWishlisted && 'fill-highlight text-highlight')} />
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
            <button
              type="button"
              disabled={!isComparing && compareCount >= MAX_COMPARE_ITEMS}
              onClick={() => dispatch(toggleCompareItem(product.id))}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border-strong py-2.5 text-sm text-text transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              <GitCompare className={cn('size-4', isComparing && 'text-accent')} />
              {isComparing ? 'In Compare' : 'Compare'}
            </button>
          </div>

          <Accordion type="single" className="mt-8">
            <AccordionItem
              value="shipping"
              title={
                <span className="flex items-center gap-2">
                  <Truck className="size-4" /> Shipping & Returns
                </span>
              }
            >
              Free standard shipping on orders over $150. Unopened bottles may be returned
              within 30 days for a full refund.
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
        <Tabs defaultValue="description">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
            <TabsTrigger value="qna">Q&A</TabsTrigger>
          </TabsList>

          <TabsContent value="description">
            <p className="max-w-2xl text-sm leading-relaxed text-text-muted">{product.description}</p>
          </TabsContent>

          <TabsContent value="notes">
            <div className="grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-3">
              {(['top', 'heart', 'base'] as const).map((tier) => (
                <div key={tier}>
                  <p className="text-xs uppercase tracking-widest text-accent">{tier} Notes</p>
                  <ul className="mt-2 flex flex-col gap-1 text-sm text-text-muted">
                    {product.notes[tier].map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews">
            <div className="max-w-2xl">
              <ReviewsList reviews={product.reviews} rating={product.rating} reviewCount={product.reviewCount} />
            </div>
          </TabsContent>

          <TabsContent value="qna">
            <div className="max-w-2xl">
              <Accordion type="single">
                {genericQna.map((item, index) => (
                  <AccordionItem key={index} value={`qna-${index}`} title={item.q}>
                    {item.a}
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {relatedProducts && relatedProducts.length > 0 && (
        <section className="border-t border-border bg-surface-raised py-20">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
            <h2 className="mb-10 font-display text-2xl text-text">You May Also Like</h2>
            <RevealGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <RevealItem key={related.id}>
                  <ProductCard product={related} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {recentlyViewedProducts && recentlyViewedProducts.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
            <h2 className="mb-10 font-display text-2xl text-text">Recently Viewed</h2>
            <RevealGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {recentlyViewedProducts.map((viewed) => (
                <RevealItem key={viewed.id}>
                  <ProductCard product={viewed} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}
    </div>
  )
}
