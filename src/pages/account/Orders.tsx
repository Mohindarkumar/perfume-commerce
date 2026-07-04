import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Package } from 'lucide-react'
import { getOrders } from '@/mocks/handlers/account'
import { Badge } from '@/components/ui/Badge'
import { SkeletonText } from '@/components/ui/Skeleton'
import { orderStatusConfig } from '@/features/account/orderStatus'
import { ROUTES } from '@/routes/paths'
import { formatPrice } from '@/lib/utils'

export function OrdersPage() {
  const { data: orders, isLoading } = useQuery({ queryKey: ['account-orders'], queryFn: getOrders })

  if (isLoading) return <SkeletonText lines={6} />

  if (!orders?.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <Package className="size-8 text-text-muted opacity-40" />
        <p className="text-sm text-text-muted">You haven't placed any orders yet.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-6 font-display text-xl text-text">Order History</h2>
      <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
        {orders.map((order) => (
          <Link
            key={order.id}
            to={ROUTES.accountOrderDetails.replace(':orderId', order.id)}
            className="flex flex-col gap-3 p-5 transition-colors hover:bg-hover sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {order.items.slice(0, 3).map((item, index) => (
                  <img
                    key={index}
                    src={item.image}
                    alt=""
                    className="size-12 rounded-md border-2 border-surface object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-text">{order.id}</p>
                <p className="text-xs text-text-muted">
                  {new Date(order.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={orderStatusConfig[order.status].variant}>{orderStatusConfig[order.status].label}</Badge>
              <p className="text-sm font-medium text-text">{formatPrice(order.total)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
