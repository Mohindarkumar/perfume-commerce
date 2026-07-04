import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type BadgeVariant = 'accent' | 'success' | 'warning' | 'error' | 'neutral' | 'outline'

const variantClasses: Record<BadgeVariant, string> = {
  accent: 'bg-accent text-accent-foreground',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning',
  error: 'bg-error/15 text-error',
  neutral: 'bg-neutral text-neutral-foreground',
  outline: 'border border-border-strong text-text bg-transparent',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ variant = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-wider',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}
