import type { Order } from '@/types/account'
import { products } from '@/mocks/fixtures/products'
import { addresses } from '@/mocks/fixtures/addresses'
import { daysAgo } from '@/mocks/generators/random'

function buildOrder(
  id: string,
  status: Order['status'],
  daysSincePlaced: number,
  productIndexes: number[],
): Order {
  const items = productIndexes.map((index) => {
    const product = products[index % products.length]!
    const variant = product.variants[0]!
    return {
      productId: product.id,
      productSlug: product.slug,
      name: product.name,
      image: product.images[0] ?? '',
      variantLabel: `${variant.sizeMl}ml`,
      quantity: 1,
      unitPrice: variant.price,
    }
  })
  const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
  const shipping = subtotal > 150 ? 0 : 12
  const tax = Math.round(subtotal * 0.08)

  return {
    id,
    placedAt: daysAgo(daysSincePlaced),
    status,
    items,
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
    shippingAddress: addresses[0]!,
    trackingNumber: `MN${id.replace(/\D/g, '')}TRK`,
    estimatedDelivery: daysAgo(daysSincePlaced - 5),
  }
}

export const orders: Order[] = [
  buildOrder('ORD-10482', 'delivered', 42, [0, 2]),
  buildOrder('ORD-10510', 'delivered', 21, [1]),
  buildOrder('ORD-10556', 'shipped', 4, [3, 5]),
  buildOrder('ORD-10570', 'out-for-delivery', 1, [7]),
  buildOrder('ORD-10578', 'processing', 0, [9, 10, 11]),
]
