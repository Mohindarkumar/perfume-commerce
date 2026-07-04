import { MailCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { ROUTES } from '@/routes/paths'

export function VerifyEmailPage() {
  const { showToast } = useToast()

  return (
    <AuthLayout>
      <div className="flex flex-col items-center text-center">
        <MailCheck className="mb-4 size-10 text-accent" />
        <h1 className="mb-1 font-display text-2xl text-text">Verify your email</h1>
        <p className="mb-8 text-sm text-text-muted">
          We've sent a confirmation link to your inbox. Click it to activate your account.
        </p>
        <Button
          variant="outline"
          onClick={() => showToast({ variant: 'info', title: 'Verification email resent' })}
        >
          Resend Email
        </Button>
        <Link to={ROUTES.login} className="mt-6 text-sm text-accent hover:underline">
          Back to Sign In
        </Link>
      </div>
    </AuthLayout>
  )
}
