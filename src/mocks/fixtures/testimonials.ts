import type { StoreLocation, Testimonial } from '@/types/content'
import { avatarPhotos } from '@/mocks/generators/unsplashImages'

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Amelia Marsh',
    avatar: avatarPhotos[0]!,
    quote:
      'Noir Absolu is the first fragrance that has ever gotten unsolicited compliments from strangers. The packaging alone feels like an occasion.',
    rating: 5,
    location: 'London, UK',
  },
  {
    id: 'test-2',
    author: 'Julien Renaud',
    avatar: avatarPhotos[1]!,
    quote: "Velvet Oud is worth the wait list. I have never worn anything with this kind of depth.",
    rating: 5,
    location: 'Paris, France',
  },
  {
    id: 'test-3',
    author: 'Sofia Kessler',
    avatar: avatarPhotos[2]!,
    quote: 'Bone & Bergamot is my entire personality between March and October. Impossibly easy to wear.',
    rating: 4,
    location: 'Berlin, Germany',
  },
  {
    id: 'test-4',
    author: 'Nikhil Prasad',
    avatar: avatarPhotos[4]!,
    quote: 'Customer service helped me pick a scent over chat and it was spot on. Genuinely impressed.',
    rating: 5,
    location: 'Mumbai, India',
  },
]

export const storeLocations: StoreLocation[] = [
  {
    id: 'store-1',
    name: 'Maison Noir — Mayfair',
    address: '14 Mount Street',
    city: 'London',
    country: 'United Kingdom',
    phone: '+44 20 7946 0958',
    hours: 'Mon–Sat 10:00–19:00',
    lat: 51.509,
    lng: -0.148,
  },
  {
    id: 'store-2',
    name: 'Maison Noir — Le Marais',
    address: '22 Rue des Francs Bourgeois',
    city: 'Paris',
    country: 'France',
    phone: '+33 1 42 71 20 15',
    hours: 'Mon–Sat 10:00–19:30',
    lat: 48.857,
    lng: 2.362,
  },
  {
    id: 'store-3',
    name: 'Maison Noir — SoHo',
    address: '145 Spring Street',
    city: 'New York',
    country: 'United States',
    phone: '+1 212 555 0148',
    hours: 'Daily 11:00–20:00',
    lat: 40.724,
    lng: -74.001,
  },
  {
    id: 'store-4',
    name: 'Maison Noir — Ginza',
    address: '5-7-2 Ginza, Chuo City',
    city: 'Tokyo',
    country: 'Japan',
    phone: '+81 3-1234-5678',
    hours: 'Daily 11:00–20:00',
    lat: 35.671,
    lng: 139.765,
  },
]
