import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/layouts/AuthLayout'
import { OtpInput } from '@/features/auth/components/OtpInput'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { ROUTES } from '@/routes/paths'

export function VerifyOtpPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [code, setCode] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  function handleVerify() {
    if (code.length < 6) return
    setIsVerifying(true)
    // TRACK2: real OTP verification.
    window.setTimeout(() => {
      setIsVerifying(false)
      showToast({ variant: 'success', title: 'Verified' })
      navigate(ROUTES.account)
    }, 800)
  }

  return (
    <AuthLayout>
      <h1 className="mb-1 font-display text-2xl text-text">Enter verification code</h1>
      <p className="mb-8 text-sm text-text-muted">We sent a 6-digit code to your phone.</p>

      <OtpInput onComplete={setCode} />

      <Button className="mt-8 w-full" disabled={code.length < 6} isLoading={isVerifying} onClick={handleVerify}>
        Verify
      </Button>

      <p className="mt-6 text-center text-sm text-text-muted">
        Didn't get a code?{' '}
        <button
          type="button"
          onClick={() => showToast({ variant: 'info', title: 'Code resent' })}
          className="text-accent hover:underline"
        >
          Resend
        </button>
      </p>
    </AuthLayout>
  )
}
