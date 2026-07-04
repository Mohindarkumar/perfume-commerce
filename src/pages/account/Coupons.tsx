import { useQuery } from '@tanstack/react-query'
import { Ticket, Copy } from 'lucide-react'
import { getCoupons } from '@/mocks/handlers/account'
import { SkeletonText } from '@/components/ui/Skeleton'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'

export function CouponsPage() {
  const { data: coupons, isLoading } = useQuery({ queryKey: ['coupons'], queryFn: getCoupons })
  const { showToast } = useToast()

  if (isLoading) return <SkeletonText lines={4} />

  if (!coupons?.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <Ticket className="size-8 text-text-muted opacity-40" />
        <p className="text-sm text-text-muted">No coupons available right now.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-6 font-display text-xl text-text">Your Coupons</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className={cn(
              'flex items-center justify-between rounded-lg border border-dashed border-border-strong p-5',
              coupon.isUsed && 'opacity-50',
            )}
          >
            <div>
              <p className="font-display text-lg text-accent">{coupon.discountLabel}</p>
              <p className="text-sm text-text-muted">{coupon.description}</p>
              <p className="mt-1 font-mono text-xs text-text-muted">{coupon.code}</p>
            </div>
            {coupon.isUsed ? (
              <Badge variant="neutral">Used</Badge>
            ) : (
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(coupon.code)
                  showToast({ variant: 'success', title: 'Code copied' })
                }}
                aria-label={`Copy code ${coupon.code}`}
                className="rounded-full p-2 text-text-muted hover:bg-hover hover:text-text"
              >
                <Copy className="size-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
