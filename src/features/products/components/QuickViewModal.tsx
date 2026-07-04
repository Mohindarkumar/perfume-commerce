import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Star } from 'lucide-react'
import { getProductBySlug } from '@/mocks/handlers/products'
import { Modal } from '@/components/ui/Modal'
import { Button, LinkButton } from '@/components/ui/Button'
import { SkeletonText } from '@/components/ui/Skeleton'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { closeModal } from '@/store/slices/uiSlice'
import { addItem } from '@/store/slices/cartSlice'
import { useToast } from '@/components/ui/Toast'
import { formatPrice, cn } from '@/lib/utils'

export function QuickViewModal() {
  const activeModal = useAppSelector((state) => state.ui.modal.activeModal)
  const modalProps = useAppSelector((state) => state.ui.modal.modalProps)
  const dispatch = useAppDispatch()
  const { showToast } = useToast()
  const isOpen = activeModal === 'quick-view'
  const slug = typeof modalProps.slug === 'string' ? modalProps.slug : undefined
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)

  const { data: product, isLoading } = useQuery({
    queryKey: ['quick-view-product', slug],
    queryFn: () => getProductBySlug(slug ?? ''),
    enabled: Boolean(slug) && isOpen,
  })

  const selectedVariant = product?.variants.find((v) => v.id === selectedVariantId) ?? product?.variants[0]

  function handleAddToCart() {
    if (!product || !selectedVariant) return
    dispatch(
      addItem({
        id: `${product.id}-${selectedVariant.id}`,
        productId: product.id,
        variantId: selectedVariant.id,
        name: product.name,
        variantLabel: `${selectedVariant.sizeMl}ml`,
        image: product.images[0] ?? '',
        unitPrice: selectedVariant.price,
      }),
    )
    showToast({ variant: 'success', title: 'Added to bag', description: product.name })
    dispatch(closeModal())
  }

  return (
    <Modal isOpen={isOpen} onClose={() => dispatch(closeModal())} className="max-w-2xl">
      {isLoading || !product ? (
        <SkeletonText lines={6} />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-lg bg-surface-raised">
            <img src={product.images[0]} alt={product.name} className="size-full object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-text-muted">{product.brand}</p>
            <h2 className="mt-1 font-display text-2xl text-text">{product.name}</h2>
            <div className="mt-1 flex items-center gap-1 text-xs text-text-muted">
              <Star className="size-3 fill-accent text-accent" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </div>
            <p className="mt-3 text-xl font-medium text-text">{formatPrice(selectedVariant?.price ?? 0)}</p>
            <p className="mt-2 text-sm text-text-muted">{product.shortDescription}</p>

            <div className="mt-4 flex gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs transition-colors',
                    selectedVariant?.id === variant.id
                      ? 'border-transparent bg-primary text-primary-foreground'
                      : 'border-border-strong text-text',
                  )}
                >
                  {variant.sizeMl}ml
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <Button onClick={handleAddToCart}>Add to Bag</Button>
              <LinkButton
                variant="outline"
                to={`/product/${product.slug}`}
                onClick={() => dispatch(closeModal())}
              >
                View Full Details
              </LinkButton>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
