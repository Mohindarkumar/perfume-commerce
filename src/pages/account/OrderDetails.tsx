import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getOrderById } from '@/mocks/handlers/account'
import { Badge } from '@/components/ui/Badge'
import { SkeletonText } from '@/components/ui/Skeleton'
import { LinkButton } from '@/components/ui/Button'
import { orderStatusConfig } from '@/features/account/orderStatus'
import { ROUTES } from '@/routes/paths'
import { formatPrice } from '@/lib/utils'

export function OrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => getOrderById(orderId ?? ''),
    enabled: Boolean(orderId),
  })

  if (isLoading) return <SkeletonText lines={8} />

  if (!order) {
    return <p className="text-sm text-text-muted">Order not found.</p>
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl text-text">{order.id}</h2>
          <p className="text-sm text-text-muted">
            Placed {new Date(order.placedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={orderStatusConfig[order.status].variant}>{orderStatusConfig[order.status].label}</Badge>
          <LinkButton to={ROUTES.accountOrderTracking.replace(':orderId', order.id)} variant="outline" size="sm">
            Track Order
          </LinkButton>
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <ul className="divide-y divide-border">
          {order.items.map((item, index) => (
            <li key={index} className="flex items-center gap-4 p-4">
              <img src={item.image} alt="" className="size-16 rounded-md object-cover" />
              <div className="flex-1">
                <Link to={`/product/${item.productSlug}`} className="text-sm font-medium text-text hover:text-accent">
                  {item.name}
                </Link>
                <p className="text-xs text-text-muted">
                  {item.variantLabel} · Qty {item.quantity}
                </p>
              </div>
              <p className="text-sm font-medium text-text">{formatPrice(item.unitPrice * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 border-t border-border p-4 text-sm">
          <div className="flex justify-between text-text-muted">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>Tax</span>
            <span>{formatPrice(order.tax)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2 font-medium text-text">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-2 text-sm font-medium text-text">Shipping Address</h3>
        <p className="text-sm text-text-muted">{order.shippingAddress.fullName}</p>
        <p className="text-sm text-text-muted">{order.shippingAddress.line1}</p>
        <p className="text-sm text-text-muted">
          {order.shippingAddress.city}, {order.shippingAddress.postalCode}
        </p>
        <p className="text-sm text-text-muted">{order.shippingAddress.country}</p>
      </div>
    </div>
  )
}
