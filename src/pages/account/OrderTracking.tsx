import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Check, Package, PackageCheck, Truck } from 'lucide-react'
import { getOrderById } from '@/mocks/handlers/account'
import { SkeletonText } from '@/components/ui/Skeleton'
import { orderStatusSteps } from '@/features/account/orderStatus'
import { cn } from '@/lib/utils'

const stepIcons = [Package, Truck, Truck, PackageCheck]
const stepLabels = ['Order Placed', 'Shipped', 'Out for Delivery', 'Delivered']

export function OrderTrackingPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => getOrderById(orderId ?? ''),
    enabled: Boolean(orderId),
  })

  if (isLoading) return <SkeletonText lines={6} />
  if (!order) return <p className="text-sm text-text-muted">Order not found.</p>

  const currentStepIndex = orderStatusSteps.indexOf(order.status)

  return (
    <div>
      <h2 className="mb-1 font-display text-xl text-text">Tracking {order.id}</h2>
      <p className="mb-10 text-sm text-text-muted">
        Tracking number: {order.trackingNumber} · Estimated delivery{' '}
        {new Date(order.estimatedDelivery).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
      </p>

      <div className="relative flex justify-between">
        <div className="absolute left-0 right-0 top-5 h-0.5 bg-border" />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(currentStepIndex / (orderStatusSteps.length - 1)) * 100}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-5 h-0.5 bg-accent"
        />
        {stepLabels.map((label, index) => {
          const Icon = stepIcons[index] ?? Check
          const isComplete = index <= currentStepIndex
          return (
            <div key={label} className="relative z-10 flex flex-1 flex-col items-center gap-2 text-center">
              <span
                className={cn(
                  'flex size-10 items-center justify-center rounded-full border-2 bg-background',
                  isComplete ? 'border-accent text-accent' : 'border-border-strong text-text-muted',
                )}
              >
                {isComplete ? <Check className="size-4" /> : <Icon className="size-4" />}
              </span>
              <p className={cn('max-w-20 text-xs', isComplete ? 'text-text' : 'text-text-muted')}>{label}</p>
            </div>
          )
        })}
      </div>

      {order.status === 'cancelled' && (
        <p className="mt-10 text-center text-sm text-error">This order was cancelled.</p>
      )}
    </div>
  )
}
