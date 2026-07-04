import { GoogleIcon, AppleIcon } from '@/components/icons/SocialIcons'
import { useToast } from '@/components/ui/Toast'

export function SocialLoginButtons() {
  const { showToast } = useToast()

  function handleClick(provider: string) {
    // TRACK2: real OAuth flow.
    showToast({ variant: 'info', title: `${provider} sign-in`, description: 'Not available in this preview.' })
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => handleClick('Google')}
        className="flex items-center justify-center gap-2 rounded-full border border-border-strong py-2.5 text-sm text-text transition-colors hover:border-accent"
      >
        <GoogleIcon className="size-4" /> Google
      </button>
      <button
        type="button"
        onClick={() => handleClick('Apple')}
        className="flex items-center justify-center gap-2 rounded-full border border-border-strong py-2.5 text-sm text-text transition-colors hover:border-accent"
      >
        <AppleIcon className="size-4" /> Apple
      </button>
    </div>
  )
}
