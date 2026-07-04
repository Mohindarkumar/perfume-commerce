import { useParams, useLocation, Link } from 'react-router-dom'
import { CheckCircle2, Clock, Download, XCircle } from 'lucide-react'
import { LinkButton } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'
import { formatPrice } from '@/lib/utils'
import type { PaymentResult } from '@/store/slices/checkoutSlice'

interface ConfirmationState {
  result?: PaymentResult
  total?: number
}

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const location = useLocation()
  const state = (location.state as ConfirmationState | null) ?? {}
  const result = state.result ?? 'success'
  const total = state.total ?? 0

  if (result === 'failed') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <XCircle className="size-12 text-error" />
        <h1 className="font-display text-2xl text-text">Payment failed</h1>
        <p className="text-sm text-text-muted">
          We couldn't process your payment for order {orderId}. No charge was made. Please try again.
        </p>
        <LinkButton to={ROUTES.checkoutPayment} showArrow>
          Retry Payment
        </LinkButton>
      </div>
    )
  }

  if (result === 'pending') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <Clock className="size-12 text-warning" />
        <h1 className="font-display text-2xl text-text">Payment pending</h1>
        <p className="text-sm text-text-muted">
          Order {orderId} is awaiting payment confirmation from your bank. We'll email you once it's confirmed.
        </p>
        <LinkButton to={ROUTES.home}>Return Home</LinkButton>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg text-center">
      <CheckCircle2 className="mx-auto size-12 text-success" />
      <h1 className="mt-4 font-display text-3xl text-text">Thank you for your order</h1>
      <p className="mt-2 text-sm text-text-muted">
        A confirmation has been sent to your email. Your order will arrive within 3–5 business days.
      </p>

      <div className="mt-8 rounded-lg border border-border p-6 text-left">
        <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-text-muted">Order Number</p>
            <p className="font-display text-lg text-text">{orderId}</p>
          </div>
          <button
            type="button"
            className="flex items-center gap-1.5 text-sm text-accent hover:underline"
            onClick={() => window.print()}
          >
            <Download className="size-4" /> Invoice
          </button>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Order Total</span>
          <span className="font-medium text-text">{formatPrice(total)}</span>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <LinkButton to={ROUTES.accountOrders} variant="outline">
          View Orders
        </LinkButton>
        <LinkButton to={ROUTES.shop} showArrow>
          Continue Shopping
        </LinkButton>
      </div>

      <p className="mt-8 text-xs text-text-muted">
        Need help?{' '}
        <Link to={ROUTES.contact} className="text-accent hover:underline">
          Contact support
        </Link>
      </p>
    </div>
  )
}
