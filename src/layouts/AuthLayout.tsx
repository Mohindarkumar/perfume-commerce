import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ROUTES } from '@/routes/paths'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-primary lg:block">
        <img src={heroPhotos[1]!} alt="" className="absolute inset-0 size-full object-cover opacity-60" />
        <div className="absolute inset-0 flex flex-col justify-end p-16 text-text-inverse">
          <p className="font-display text-3xl leading-snug">
            "A fragrance built to last a lifetime deserves more than a lifetime of shortcuts."
          </p>
          <p className="mt-4 text-sm text-text-inverse/60">— Elise Bonnard, Founder</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm"
        >
          <Link to={ROUTES.home} className="mb-10 block text-center font-display text-xl tracking-[0.2em] text-text">
            MAISON NOIR
          </Link>
          {children}
        </motion.div>
      </div>
    </div>
  )
}
