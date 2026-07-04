import { useState, type FormEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Gift } from 'lucide-react'
import { getGiftCards } from '@/mocks/handlers/account'
import { SkeletonText } from '@/components/ui/Skeleton'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { formatPrice } from '@/lib/utils'

export function GiftCardsPage() {
  const { data: giftCards, isLoading } = useQuery({ queryKey: ['gift-cards'], queryFn: getGiftCards })
  const { showToast } = useToast()
  const [code, setCode] = useState('')

  function handleRedeem(event: FormEvent) {
    event.preventDefault()
    if (!code.trim()) return
    // TRACK2: real gift card redemption.
    showToast({ variant: 'success', title: 'Gift card added', description: code })
    setCode('')
  }

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h2 className="mb-6 font-display text-xl text-text">Your Gift Cards</h2>
        {isLoading ? (
          <SkeletonText lines={3} />
        ) : giftCards?.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <Gift className="size-8 text-text-muted opacity-40" />
            <p className="text-sm text-text-muted">No gift cards on your account yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {giftCards?.map((card) => (
              <div key={card.id} className="rounded-lg bg-[image:var(--gradient-hero)] p-6 text-text-inverse">
                <Gift className="mb-4 size-6 text-accent" />
                <p className="font-display text-2xl">{formatPrice(card.balance)}</p>
                <p className="text-xs text-text-inverse/60">of {formatPrice(card.originalAmount)} original balance</p>
                <p className="mt-4 font-mono text-xs text-text-inverse/80">{card.code}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="max-w-sm">
        <h2 className="mb-4 font-display text-xl text-text">Redeem a Gift Card</h2>
        <form onSubmit={handleRedeem} className="flex gap-2">
          <Input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Enter gift card code"
            aria-label="Gift card code"
          />
          <Button type="submit" className="shrink-0">
            Redeem
          </Button>
        </form>
      </div>
    </div>
  )
}
