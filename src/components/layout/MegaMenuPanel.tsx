import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { NavItem } from '@/constants/nav'

export function MegaMenuPanel({ item, onClose }: { item: NavItem; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full border-b border-border bg-surface shadow-elevated"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-4 gap-10 px-10 py-10">
        {item.columns?.map((column) => (
          <div key={column.heading}>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-muted">
              {column.heading}
            </h3>
            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    onClick={onClose}
                    className="text-sm text-text transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {item.feature && (
          <Link
            to={item.feature.href}
            onClick={onClose}
            className="group relative col-span-1 overflow-hidden rounded-lg bg-[image:var(--gradient-hero)]"
          >
            <div className="flex aspect-[4/5] flex-col justify-end p-6">
              <p className="font-display text-lg text-text-inverse">{item.feature.title}</p>
              <span className="mt-1 text-xs uppercase tracking-widest text-text-inverse/70 transition-transform duration-300 group-hover:translate-x-1">
                Discover →
              </span>
            </div>
          </Link>
        )}
      </div>
    </motion.div>
  )
}
