import { motion } from 'framer-motion'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { heroPhotos } from '@/mocks/generators/unsplashImages'

const posts = [heroPhotos[0]!, heroPhotos[7]!, heroPhotos[2]!, heroPhotos[4]!, heroPhotos[8]!, heroPhotos[5]!]

export function InstagramGallery() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
      <RevealGroup className="mb-10 flex flex-col items-center text-center" viewportAmount={0.5}>
        <RevealItem>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">@maisonnoir</p>
        </RevealItem>
        <RevealItem>
          <h2 className="font-display text-3xl text-text">Worn in the Wild</h2>
        </RevealItem>
      </RevealGroup>

      <div className="grid grid-cols-3 gap-3 lg:grid-cols-6">
        {posts.map((image, index) => (
          <motion.button
            key={index}
            type="button"
            aria-label="View on Instagram"
            className="group relative aspect-square overflow-hidden rounded-md"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={image} alt="" className="size-full object-cover" />
            <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/20" />
          </motion.button>
        ))}
      </div>
    </section>
  )
}
