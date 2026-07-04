import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SocialLoginButtons } from '@/features/auth/components/SocialLoginButtons'
import { useToast } from '@/components/ui/Toast'
import { ROUTES } from '@/routes/paths'

export function LoginPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    // TRACK2: real authentication call.
    window.setTimeout(() => {
      setIsSubmitting(false)
      showToast({ variant: 'success', title: 'Welcome back' })
      navigate(ROUTES.account)
    }, 900)
  }

  return (
    <AuthLayout>
      <h1 className="mb-1 font-display text-2xl text-text">Welcome back</h1>
      <p className="mb-8 text-sm text-text-muted">Sign in to your Maison Noir account.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input type="email" label="Email" required placeholder="you@example.com" icon={<Mail className="size-4" />} />
        <Input type="password" label="Password" required placeholder="••••••••" icon={<Lock className="size-4" />} />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-text-muted">
            <input type="checkbox" className="rounded border-border-strong" />
            Remember me
          </label>
          <Link to={ROUTES.forgotPassword} className="text-accent hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" isLoading={isSubmitting} className="mt-2">
          Sign In
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4 text-xs text-text-muted">
        <div className="h-px flex-1 bg-border" />
        Or continue with
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialLoginButtons />

      <p className="mt-8 text-center text-sm text-text-muted">
        Don't have an account?{' '}
        <Link to={ROUTES.register} className="text-accent hover:underline">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}
