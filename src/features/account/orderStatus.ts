import type { OrderStatus } from '@/types/account'
import type { BadgeVariant } from '@/components/ui/Badge'

export const orderStatusConfig: Record<OrderStatus, { label: string; variant: BadgeVariant }> = {
  processing: { label: 'Processing', variant: 'neutral' },
  shipped: { label: 'Shipped', variant: 'accent' },
  'out-for-delivery': { label: 'Out for Delivery', variant: 'accent' },
  delivered: { label: 'Delivered', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'error' },
}

export const orderStatusSteps: OrderStatus[] = ['processing', 'shipped', 'out-for-delivery', 'delivered']
