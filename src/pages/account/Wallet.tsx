import { useQuery } from '@tanstack/react-query'
import { ArrowDownLeft, ArrowUpRight, Wallet as WalletIcon } from 'lucide-react'
import { getWalletTransactions } from '@/mocks/handlers/account'
import { SkeletonText } from '@/components/ui/Skeleton'
import { formatPrice, cn } from '@/lib/utils'

export function WalletPage() {
  const { data: transactions, isLoading } = useQuery({
    queryKey: ['wallet-transactions'],
    queryFn: getWalletTransactions,
  })

  const balance = transactions?.reduce(
    (total, tx) => total + (tx.type === 'credit' ? tx.amount : -tx.amount),
    0,
  )

  return (
    <div>
      <div className="mb-10 rounded-lg border border-border bg-surface-raised p-8">
        <WalletIcon className="mb-3 size-6 text-accent" />
        <p className="font-display text-3xl text-text">{isLoading ? '—' : formatPrice(balance ?? 0)}</p>
        <p className="text-sm text-text-muted">Available Balance</p>
      </div>

      <h2 className="mb-6 font-display text-xl text-text">Transaction History</h2>
      {isLoading ? (
        <SkeletonText lines={4} />
      ) : (
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {transactions?.map((tx) => (
            <div key={tx.id} className="flex items-center gap-4 p-4">
              <span
                className={cn(
                  'flex size-9 items-center justify-center rounded-full',
                  tx.type === 'credit' ? 'bg-success/15 text-success' : 'bg-error/15 text-error',
                )}
              >
                {tx.type === 'credit' ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
              </span>
              <div className="flex-1">
                <p className="text-sm text-text">{tx.label}</p>
                <p className="text-xs text-text-muted">
                  {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <p className={cn('text-sm font-medium', tx.type === 'credit' ? 'text-success' : 'text-error')}>
                {tx.type === 'credit' ? '+' : '-'}
                {formatPrice(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
