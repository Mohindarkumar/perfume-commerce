import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Mail, CheckCircle2 } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'

export function ForgotPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    // TRACK2: real password reset email dispatch.
    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 900)
  }

  if (isSubmitted) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center text-center">
          <CheckCircle2 className="mb-4 size-10 text-success" />
          <h1 className="mb-1 font-display text-2xl text-text">Check your inbox</h1>
          <p className="mb-8 text-sm text-text-muted">
            If an account exists for {email}, we've sent a link to reset your password.
          </p>
          <Link to={ROUTES.login} className="text-sm text-accent hover:underline">
            Back to Sign In
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <h1 className="mb-1 font-display text-2xl text-text">Forgot your password?</h1>
      <p className="mb-8 text-sm text-text-muted">Enter your email and we'll send you a reset link.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          type="email"
          label="Email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          icon={<Mail className="size-4" />}
        />
        <Button type="submit" isLoading={isSubmitting} className="mt-2">
          Send Reset Link
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-text-muted">
        Remembered your password?{' '}
        <Link to={ROUTES.login} className="text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
