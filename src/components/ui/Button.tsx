import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link, type LinkProps } from 'react-router-dom'
import { ArrowRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg'

type ConflictingHandlers =
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration'

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, ConflictingHandlers> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  showArrow?: boolean
  icon?: ReactNode
}

export const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground hover:shadow-glow-accent border border-transparent',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-accent-muted',
  outline: 'bg-transparent text-text border border-border-strong hover:border-accent',
  ghost: 'bg-transparent text-text hover:bg-hover',
  link: 'bg-transparent text-text underline-offset-4 hover:underline p-0',
}

export const sizeClasses: Record<ButtonSize, string> = {
  sm: 'text-xs px-4 py-2 gap-1.5',
  md: 'text-sm px-6 py-3 gap-2',
  lg: 'text-base px-8 py-4 gap-2.5',
}

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}) {
  return cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-wide transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50',
    variantClasses[variant],
    variant !== 'link' && sizeClasses[size],
    className,
  )
}

export interface LinkButtonProps extends LinkProps {
  variant?: ButtonVariant
  size?: ButtonSize
  showArrow?: boolean
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  showArrow,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      <span className="relative">{children}</span>
      {showArrow && (
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1"
        />
      )}
    </Link>
  )
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading,
      showArrow,
      icon,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <motion.button
        ref={ref}
        disabled={disabled ?? isLoading}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={buttonClasses({ variant, size, className })}
        {...props}
      >
        {variant === 'primary' && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-[image:var(--gradient-accent-sweep)] opacity-0 transition-[transform,opacity] duration-700 ease-[var(--ease-luxe)] group-hover:translate-x-full group-hover:opacity-100"
          />
        )}
        {isLoading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          icon && <span className="inline-flex shrink-0">{icon}</span>
        )}
        <span className="relative">{children}</span>
        {showArrow && !isLoading && (
          <ArrowRight
            aria-hidden
            className="size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:translate-x-1"
          />
        )}
      </motion.button>
    )
  },
)

Button.displayName = 'Button'
