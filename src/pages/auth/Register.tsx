import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SocialLoginButtons } from '@/features/auth/components/SocialLoginButtons'
import { ROUTES } from '@/routes/paths'

export function RegisterPage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    // TRACK2: real account creation call.
    window.setTimeout(() => {
      setIsSubmitting(false)
      navigate(ROUTES.verifyEmail)
    }, 900)
  }

  return (
    <AuthLayout>
      <h1 className="mb-1 font-display text-2xl text-text">Create your account</h1>
      <p className="mb-8 text-sm text-text-muted">Join the private list and start your collection.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input label="Full Name" required placeholder="Jane Doe" icon={<User className="size-4" />} />
        <Input type="email" label="Email" required placeholder="you@example.com" icon={<Mail className="size-4" />} />
        <Input type="password" label="Password" required placeholder="At least 8 characters" icon={<Lock className="size-4" />} />
        <label className="flex items-start gap-2 text-xs text-text-muted">
          <input type="checkbox" required className="mt-0.5 rounded border-border-strong" />
          I agree to the{' '}
          <Link to={ROUTES.termsOfService} className="text-accent hover:underline">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link to={ROUTES.privacyPolicy} className="text-accent hover:underline">
            Privacy Policy
          </Link>
          .
        </label>
        <Button type="submit" isLoading={isSubmitting} className="mt-2">
          Create Account
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4 text-xs text-text-muted">
        <div className="h-px flex-1 bg-border" />
        Or continue with
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialLoginButtons />

      <p className="mt-8 text-center text-sm text-text-muted">
        Already have an account?{' '}
        <Link to={ROUTES.login} className="text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
