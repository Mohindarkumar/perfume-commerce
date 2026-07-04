import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound, Laptop, ShieldCheck, Smartphone, Trash2 } from 'lucide-react'
import { ROUTES } from '@/routes/paths'
import { useToast } from '@/components/ui/Toast'

const sessions = [
  { id: 'session-1', device: 'MacBook Pro — Chrome', location: 'London, UK', current: true, icon: Laptop },
  { id: 'session-2', device: 'iPhone 15 — Safari', location: 'London, UK', current: false, icon: Smartphone },
]

export function SecurityPage() {
  const [is2faEnabled, setIs2faEnabled] = useState(false)
  const { showToast } = useToast()

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-between rounded-lg border border-border p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck className="size-5 text-accent" />
          <div>
            <p className="text-sm font-medium text-text">Two-Factor Authentication</p>
            <p className="text-xs text-text-muted">Add an extra layer of security to your account.</p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={is2faEnabled}
          onClick={() => {
            setIs2faEnabled((v) => !v)
            showToast({ variant: 'success', title: is2faEnabled ? '2FA disabled' : '2FA enabled' })
          }}
          className={`relative h-6 w-11 rounded-full transition-colors ${is2faEnabled ? 'bg-accent' : 'bg-border-strong'}`}
        >
          <span
            className={`absolute top-0.5 size-5 rounded-full bg-white transition-transform ${is2faEnabled ? 'translate-x-5' : 'translate-x-0.5'}`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border p-5">
        <div className="flex items-center gap-3">
          <KeyRound className="size-5 text-accent" />
          <div>
            <p className="text-sm font-medium text-text">Password</p>
            <p className="text-xs text-text-muted">Last changed 3 months ago.</p>
          </div>
        </div>
        <Link to={ROUTES.accountChangePassword} className="text-sm text-accent hover:underline">
          Change Password
        </Link>
      </div>

      <div>
        <h2 className="mb-4 font-display text-xl text-text">Active Sessions</h2>
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <session.icon className="size-5 text-text-muted" />
                <div>
                  <p className="text-sm text-text">
                    {session.device} {session.current && <span className="text-xs text-accent">(This device)</span>}
                  </p>
                  <p className="text-xs text-text-muted">{session.location}</p>
                </div>
              </div>
              {!session.current && (
                <button
                  type="button"
                  onClick={() => showToast({ variant: 'info', title: 'Session revoked' })}
                  className="text-sm text-text-muted hover:text-error"
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-error/30 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trash2 className="size-5 text-error" />
            <div>
              <p className="text-sm font-medium text-text">Delete Account</p>
              <p className="text-xs text-text-muted">Permanently delete your account and all data.</p>
            </div>
          </div>
          <Link to={ROUTES.accountDeleteAccount} className="text-sm text-error hover:underline">
            Delete
          </Link>
        </div>
      </div>
    </div>
  )
}
