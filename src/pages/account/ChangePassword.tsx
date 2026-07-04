import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { ROUTES } from '@/routes/paths'

export function ChangePasswordPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const error = confirmPassword && newPassword !== confirmPassword ? 'Passwords do not match' : undefined

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (error) return
    setIsSubmitting(true)
    // TRACK2: real password change call.
    window.setTimeout(() => {
      setIsSubmitting(false)
      showToast({ variant: 'success', title: 'Password changed' })
      navigate(ROUTES.accountSecurity)
    }, 800)
  }

  return (
    <div className="max-w-sm">
      <h2 className="mb-6 font-display text-xl text-text">Change Password</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input type="password" label="Current Password" required icon={<Lock className="size-4" />} />
        <Input
          type="password"
          label="New Password"
          required
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          icon={<Lock className="size-4" />}
        />
        <Input
          type="password"
          label="Confirm New Password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          icon={<Lock className="size-4" />}
          error={error}
        />
        <Button type="submit" isLoading={isSubmitting} className="mt-2 self-start">
          Update Password
        </Button>
      </form>
    </div>
  )
}
