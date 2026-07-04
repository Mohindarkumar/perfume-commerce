import { useState } from 'react'
import { Star, BadgeCheck } from 'lucide-react'
import type { ProductReview } from '@/types/product'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

export function ReviewsList({ reviews, rating, reviewCount }: { reviews: ProductReview[]; rating: number; reviewCount: number }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { showToast } = useToast()

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`size-4 ${index < Math.round(rating) ? 'fill-accent text-accent' : 'text-border-strong'}`}
              />
            ))}
          </div>
          <p className="text-sm text-text-muted">
            {rating.toFixed(1)} out of 5 · {reviewCount} reviews
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setIsModalOpen(true)}>
          Write a Review
        </Button>
      </div>

      <ul className="flex flex-col divide-y divide-border">
        {reviews.map((review) => (
          <li key={review.id} className="py-6">
            <div className="flex items-center gap-3">
              <img src={review.avatar} alt="" className="size-9 rounded-full" />
              <div>
                <p className="flex items-center gap-1.5 text-sm font-medium text-text">
                  {review.author}
                  {review.verified && <BadgeCheck className="size-3.5 text-accent" aria-label="Verified purchase" />}
                </p>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className={`size-3 ${index < review.rating ? 'fill-accent text-accent' : 'text-border-strong'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-text">{review.title}</p>
            <p className="mt-1 text-sm text-text-muted">{review.body}</p>
          </li>
        ))}
      </ul>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Write a Review"
        description="Share your experience with this fragrance."
      >
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setIsModalOpen(false)
            showToast({ variant: 'success', title: 'Review submitted', description: 'Thanks for sharing your thoughts.' })
          }}
          className="flex flex-col gap-4"
        >
          <Input label="Review Title" required placeholder="Sum it up in a few words" />
          <div>
            <label htmlFor="review-body" className="mb-1.5 block text-sm font-medium text-text">
              Your Review
            </label>
            <textarea
              id="review-body"
              required
              rows={4}
              placeholder="What did you think?"
              className="w-full rounded-md border border-border-strong bg-surface px-4 py-3 text-sm text-text placeholder:text-text-muted focus-visible:outline-none focus-visible:border-accent"
            />
          </div>
          <Button type="submit" className="mt-2">
            Submit Review
          </Button>
        </form>
      </Modal>
    </div>
  )
}
