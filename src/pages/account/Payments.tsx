import { useQuery } from '@tanstack/react-query'
import { CreditCard, Plus, Trash2 } from 'lucide-react'
import { getPaymentMethods, getOrders } from '@/mocks/handlers/account'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SkeletonText } from '@/components/ui/Skeleton'
import { useToast } from '@/components/ui/Toast'
import { formatPrice } from '@/lib/utils'

export function PaymentsPage() {
  const { data: methods, isLoading } = useQuery({ queryKey: ['payment-methods'], queryFn: getPaymentMethods })
  const { data: orders } = useQuery({ queryKey: ['account-orders'], queryFn: getOrders })
  const { showToast } = useToast()

  return (
    <div className="flex flex-col gap-10">
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-xl text-text">Saved Payment Methods</h2>
          <Button
            size="sm"
            icon={<Plus className="size-4" />}
            onClick={() => showToast({ variant: 'info', title: 'Add payment method', description: 'Not available in this preview.' })}
          >
            Add Card
          </Button>
        </div>
        {isLoading ? (
          <SkeletonText lines={3} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {methods?.map((method) => (
              <div key={method.id} className="flex items-center justify-between rounded-lg border border-border p-5">
                <div className="flex items-center gap-3">
                  <CreditCard className="size-6 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-text">
                      {method.brand} •••• {method.last4}
                    </p>
                    <p className="text-xs text-text-muted">
                      Expires {String(method.expiryMonth).padStart(2, '0')}/{method.expiryYear}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {method.isDefault && <Badge variant="accent">Default</Badge>}
                  <button
                    type="button"
                    aria-label="Remove card"
                    onClick={() => showToast({ variant: 'info', title: 'Card removed' })}
                    className="text-text-muted hover:text-error"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-6 font-display text-xl text-text">Payment History</h2>
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {orders?.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 text-sm">
              <span className="text-text-muted">
                {order.id} ·{' '}
                {new Date(order.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="font-medium text-text">{formatPrice(order.total)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
