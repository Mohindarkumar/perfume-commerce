import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { ROUTES } from '@/routes/paths'

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const error = confirmPassword && password !== confirmPassword ? 'Passwords do not match' : undefined

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (error) return
    setIsSubmitting(true)
    // TRACK2: real password reset submission.
    window.setTimeout(() => {
      setIsSubmitting(false)
      showToast({ variant: 'success', title: 'Password updated' })
      navigate(ROUTES.login)
    }, 900)
  }

  return (
    <AuthLayout>
      <h1 className="mb-1 font-display text-2xl text-text">Set a new password</h1>
      <p className="mb-8 text-sm text-text-muted">Choose something you haven't used before.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          type="password"
          label="New Password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
          icon={<Lock className="size-4" />}
        />
        <Input
          type="password"
          label="Confirm Password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Re-enter your password"
          icon={<Lock className="size-4" />}
          error={error}
        />
        <Button type="submit" isLoading={isSubmitting} className="mt-2">
          Update Password
        </Button>
      </form>
    </AuthLayout>
  )
}
