import type { ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { X, GitCompare } from 'lucide-react'
import { getProductsByIds } from '@/mocks/handlers/products'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleCompareItem } from '@/store/slices/compareSlice'
import { addItem } from '@/store/slices/cartSlice'
import { useToast } from '@/components/ui/Toast'
import { Button, LinkButton } from '@/components/ui/Button'
import { SkeletonText } from '@/components/ui/Skeleton'
import { formatPrice } from '@/lib/utils'
import { ROUTES } from '@/routes/paths'
import type { Product } from '@/types/product'

const rows: Array<{ label: string; render: (product: Product) => ReactNode }> = [
  { label: 'Brand', render: (p) => p.brand },
  { label: 'Family', render: (p) => p.family },
  { label: 'Concentration', render: (p) => p.concentration },
  { label: 'Price', render: (p) => formatPrice(p.variants[0]?.price ?? 0) },
  { label: 'Rating', render: (p) => `${p.rating.toFixed(1)} (${p.reviewCount})` },
  { label: 'Top Notes', render: (p) => p.notes.top.join(', ') },
  { label: 'Heart Notes', render: (p) => p.notes.heart.join(', ') },
  { label: 'Base Notes', render: (p) => p.notes.base.join(', ') },
]

export function ComparePage() {
  const productIds = useAppSelector((state) => state.compare.productIds)
  const dispatch = useAppDispatch()
  const { showToast } = useToast()

  const { data: products, isLoading } = useQuery({
    queryKey: ['compare-products', productIds],
    queryFn: () => getProductsByIds(productIds),
    enabled: productIds.length > 0,
  })

  if (productIds.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-6 py-24 text-center">
        <GitCompare className="size-8 text-text-muted opacity-40" aria-hidden />
        <h1 className="font-display text-2xl text-text">Nothing to compare yet</h1>
        <p className="text-sm text-text-muted">
          Add up to four fragrances from the shop to compare notes, pricing, and ratings side by side.
        </p>
        <LinkButton to={ROUTES.shop} showArrow>
          Browse Fragrances
        </LinkButton>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
      <h1 className="mb-10 font-display text-3xl text-text">Compare Fragrances</h1>
      {isLoading ? (
        <SkeletonText lines={8} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className="w-40" />
                {products?.map((product) => (
                  <th key={product.id} className="p-4 text-left align-top">
                    <button
                      type="button"
                      onClick={() => dispatch(toggleCompareItem(product.id))}
                      aria-label={`Remove ${product.name} from comparison`}
                      className="mb-2 flex items-center gap-1 text-xs text-text-muted hover:text-error"
                    >
                      <X className="size-3.5" /> Remove
                    </button>
                    <div className="aspect-square w-32 overflow-hidden rounded-md bg-surface-raised">
                      <img src={product.images[0]} alt={product.name} className="size-full object-cover" />
                    </div>
                    <p className="mt-3 font-display text-lg text-text">{product.name}</p>
                    <Button
                      size="sm"
                      className="mt-2"
                      onClick={() => {
                        const variant = product.variants[0]
                        if (!variant) return
                        dispatch(
                          addItem({
                            id: `${product.id}-${variant.id}`,
                            productId: product.id,
                            variantId: variant.id,
                            name: product.name,
                            variantLabel: `${variant.sizeMl}ml`,
                            image: product.images[0] ?? '',
                            unitPrice: variant.price,
                          }),
                        )
                        showToast({ variant: 'success', title: 'Added to bag', description: product.name })
                      }}
                    >
                      Add to Bag
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="p-4 text-sm font-medium text-text-muted">{row.label}</td>
                  {products?.map((product) => (
                    <td key={product.id} className="p-4 text-sm text-text">
                      {row.render(product)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
