import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { getLoyaltyStatus } from '@/mocks/handlers/account'
import { SkeletonText } from '@/components/ui/Skeleton'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export function LoyaltyPage() {
  const { data: loyalty, isLoading } = useQuery({ queryKey: ['loyalty-status'], queryFn: getLoyaltyStatus })
  const { showToast } = useToast()

  if (isLoading || !loyalty) return <SkeletonText lines={6} />

  const totalForTier = loyalty.points + loyalty.pointsToNextTier
  const progress = (loyalty.points / totalForTier) * 100

  return (
    <div>
      <div className="mb-10 rounded-lg border border-border bg-surface-raised p-8">
        <div className="flex items-center gap-3">
          <Award className="size-6 text-accent" />
          <div>
            <p className="font-display text-2xl text-text">{loyalty.points.toLocaleString()} points</p>
            <p className="text-sm text-text-muted">{loyalty.tier} Tier</p>
          </div>
        </div>
        <div className="mt-6">
          <div className="h-2 overflow-hidden rounded-full bg-border">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-accent"
            />
          </div>
          <p className="mt-2 text-xs text-text-muted">
            {loyalty.pointsToNextTier} points to {loyalty.nextTier}
          </p>
        </div>
      </div>

      <h2 className="mb-6 font-display text-xl text-text">Redeem Rewards</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loyalty.rewards.map((reward) => {
          const canRedeem = loyalty.points >= reward.pointsCost
          return (
            <div key={reward.id} className="flex flex-col items-start gap-3 rounded-lg border border-border p-5">
              <p className="font-display text-lg text-text">{reward.title}</p>
              <p className="text-xs text-text-muted">{reward.pointsCost.toLocaleString()} points</p>
              <Button
                size="sm"
                variant={canRedeem ? 'primary' : 'outline'}
                disabled={!canRedeem}
                onClick={() => showToast({ variant: 'success', title: `${reward.title} redeemed` })}
              >
                Redeem
              </Button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
