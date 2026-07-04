import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { AuthLayout } from '@/layouts/AuthLayout'
import { OtpInput } from '@/features/auth/components/OtpInput'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/routes/paths'

export function TwoFactorPage() {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  function handleVerify() {
    if (code.length < 6) return
    setIsVerifying(true)
    // TRACK2: real 2FA verification against authenticator app / SMS.
    window.setTimeout(() => {
      setIsVerifying(false)
      navigate(ROUTES.account)
    }, 800)
  }

  return (
    <AuthLayout>
      <div className="mb-8 flex flex-col items-center text-center">
        <ShieldCheck className="mb-4 size-10 text-accent" />
        <h1 className="mb-1 font-display text-2xl text-text">Two-factor authentication</h1>
        <p className="text-sm text-text-muted">Enter the 6-digit code from your authenticator app.</p>
      </div>

      <OtpInput onComplete={setCode} />

      <Button className="mt-8 w-full" disabled={code.length < 6} isLoading={isVerifying} onClick={handleVerify}>
        Verify & Continue
      </Button>
    </AuthLayout>
  )
}
