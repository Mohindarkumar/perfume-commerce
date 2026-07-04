import { Hero } from '@/features/home/components/Hero'
import { FeaturedProducts } from '@/features/home/components/FeaturedProducts'
import { BrandStory } from '@/features/home/components/BrandStory'
import { Testimonials } from '@/features/home/components/Testimonials'
import { Newsletter } from '@/features/home/components/Newsletter'
import { InstagramGallery } from '@/features/home/components/InstagramGallery'

export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
    </>
  )
}
