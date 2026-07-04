export function MaintenancePage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-primary px-6 text-center text-primary-foreground">
      <p className="font-display text-2xl tracking-[0.2em]">MAISON NOIR</p>
      <h1 className="mt-6 font-display text-3xl">We're refining the atelier.</h1>
      <p className="mt-3 max-w-md text-sm text-primary-foreground/70">
        We're temporarily offline for scheduled maintenance. Please check back shortly.
      </p>
    </div>
  )
}
