import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Award, Heart, Package } from 'lucide-react'
import { getOrders, getLoyaltyStatus } from '@/mocks/handlers/account'
import { useAppSelector } from '@/store/hooks'
import { Badge } from '@/components/ui/Badge'
import { SkeletonText } from '@/components/ui/Skeleton'
import { orderStatusConfig } from '@/features/account/orderStatus'
import { ROUTES } from '@/routes/paths'
import { formatPrice } from '@/lib/utils'

export function AccountDashboardPage() {
  const { data: orders, isLoading } = useQuery({ queryKey: ['account-orders'], queryFn: getOrders })
  const { data: loyalty } = useQuery({ queryKey: ['loyalty-status'], queryFn: getLoyaltyStatus })
  const wishlistCount = useAppSelector((state) => state.wishlist.productIds.length)

  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border p-6">
          <Package className="mb-3 size-5 text-accent" />
          <p className="text-2xl font-medium text-text">{orders?.length ?? '—'}</p>
          <p className="text-sm text-text-muted">Total Orders</p>
        </div>
        <div className="rounded-lg border border-border p-6">
          <Award className="mb-3 size-5 text-accent" />
          <p className="text-2xl font-medium text-text">{loyalty?.points ?? '—'}</p>
          <p className="text-sm text-text-muted">Loyalty Points ({loyalty?.tier})</p>
        </div>
        <div className="rounded-lg border border-border p-6">
          <Heart className="mb-3 size-5 text-accent" />
          <p className="text-2xl font-medium text-text">{wishlistCount}</p>
          <p className="text-sm text-text-muted">Wishlist Items</p>
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl text-text">Recent Orders</h2>
          <Link to={ROUTES.accountOrders} className="text-sm text-accent hover:underline">
            View all
          </Link>
        </div>
        {isLoading ? (
          <SkeletonText lines={4} />
        ) : (
          <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {orders?.slice(0, 3).map((order) => (
              <Link
                key={order.id}
                to={ROUTES.accountOrderDetails.replace(':orderId', order.id)}
                className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-hover"
              >
                <div>
                  <p className="text-sm font-medium text-text">{order.id}</p>
                  <p className="text-xs text-text-muted">
                    {new Date(order.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    {' · '}
                    {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={orderStatusConfig[order.status].variant}>
                    {orderStatusConfig[order.status].label}
                  </Badge>
                  <p className="text-sm font-medium text-text">{formatPrice(order.total)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
