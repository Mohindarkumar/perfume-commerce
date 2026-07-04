import { useState, type FormEvent } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { avatarPhotos } from '@/mocks/generators/unsplashImages'

export function ProfilePage() {
  const { showToast } = useToast()
  const [isSaving, setIsSaving] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setIsSaving(true)
    // TRACK2: real profile update call.
    window.setTimeout(() => {
      setIsSaving(false)
      showToast({ variant: 'success', title: 'Profile updated' })
    }, 800)
  }

  return (
    <div className="max-w-lg">
      <div className="mb-8 flex items-center gap-4">
        <img src={avatarPhotos[0]!} alt="" className="size-16 rounded-full" />
        <div>
          <Button type="button" variant="outline" size="sm">
            Change Photo
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="First Name" defaultValue="Jordan" required />
          <Input label="Last Name" defaultValue="Ellis" required />
        </div>
        <Input type="email" label="Email" defaultValue="jordan.ellis@example.com" required />
        <Input type="tel" label="Phone" defaultValue="+44 7700 900123" />
        <Button type="submit" isLoading={isSaving} className="mt-2 self-start">
          Save Changes
        </Button>
      </form>
    </div>
  )
}
