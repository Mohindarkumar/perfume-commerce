import { useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useMediaQuery, breakpoints } from '@/hooks/useMediaQuery'

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [origin, setOrigin] = useState('50% 50%')
  const [isZoomed, setIsZoomed] = useState(false)
  const isTouch = useMediaQuery(breakpoints.touch)
  const activeImage = images[activeIndex] ?? images[0]

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (isTouch) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  return (
    <div>
      <div
        className="relative aspect-square cursor-zoom-in overflow-hidden rounded-lg bg-surface-raised"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => !isTouch && setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      >
        <motion.img
          key={activeImage}
          src={activeImage}
          alt={name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: isZoomed ? 1.6 : 1 }}
          transition={{ duration: isZoomed ? 0.3 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: origin }}
          className="size-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((image, index) => (
            <button
              key={image + index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View image ${index + 1}`}
              aria-current={activeIndex === index}
              className={cn(
                'size-20 shrink-0 overflow-hidden rounded-md border-2 transition-colors',
                activeIndex === index ? 'border-accent' : 'border-transparent',
              )}
            >
              <img src={image} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
