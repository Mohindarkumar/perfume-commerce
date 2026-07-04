import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Bell, BellOff } from 'lucide-react'
import { getNotifications } from '@/mocks/handlers/account'
import { SkeletonText } from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

export function NotificationsPage() {
  const { data, isLoading } = useQuery({ queryKey: ['notifications'], queryFn: getNotifications })
  const [readIds, setReadIds] = useState<string[]>([])

  if (isLoading) return <SkeletonText lines={5} />

  if (!data?.length) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-center">
        <BellOff className="size-8 text-text-muted opacity-40" />
        <p className="text-sm text-text-muted">You're all caught up.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-6 font-display text-xl text-text">Notifications</h2>
      <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
        {data.map((notification) => {
          const isRead = notification.isRead || readIds.includes(notification.id)
          return (
            <button
              key={notification.id}
              type="button"
              onClick={() => setReadIds((current) => [...current, notification.id])}
              className="flex items-start gap-3 p-4 text-left transition-colors hover:bg-hover"
            >
              <Bell className={cn('mt-0.5 size-4 shrink-0', isRead ? 'text-text-muted' : 'text-accent')} />
              <div className="flex-1">
                <p className={cn('text-sm', isRead ? 'text-text-muted' : 'font-medium text-text')}>
                  {notification.title}
                </p>
                <p className="mt-0.5 text-sm text-text-muted">{notification.body}</p>
                <p className="mt-1 text-xs text-text-muted">
                  {new Date(notification.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
              {!isRead && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
