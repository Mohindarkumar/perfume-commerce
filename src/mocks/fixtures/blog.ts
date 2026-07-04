import type { BlogPost } from '@/types/content'
import { avatarPhotos, lifestylePhotos } from '@/mocks/generators/unsplashImages'

export const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'anatomy-of-an-accord',
    title: 'The Anatomy of an Accord',
    excerpt: 'How top, heart, and base notes negotiate with each other over the course of a wear.',
    content:
      'Every fragrance is a timeline, not a single moment. The top notes you smell in the first ten minutes are designed to evaporate quickly, making room for the heart — the emotional core of the composition — before settling into a base that can linger for hours. Understanding this structure changes how you shop for scent entirely...',
    coverImage: lifestylePhotos[0]!,
    author: 'Elise Bonnard',
    authorAvatar: avatarPhotos[2]!,
    publishedAt: '2026-05-02T09:00:00.000Z',
    readMinutes: 6,
    category: 'Craft',
    tags: ['notes', 'education'],
  },
  {
    id: 'post-2',
    slug: 'why-oud-is-so-expensive',
    title: 'Why Oud Is So Expensive — And Why That Matters',
    excerpt: 'A look at agarwood scarcity, sustainable sourcing, and what you are actually paying for.',
    content:
      'Genuine oud comes from infected agarwood trees, a process that cannot be rushed or mass-produced. Sustainable sourcing means working directly with cultivated plantations rather than wild-harvested trees, which has real implications for both quality and conservation...',
    coverImage: lifestylePhotos[4]!,
    author: 'Marcus Webb',
    authorAvatar: avatarPhotos[1]!,
    publishedAt: '2026-04-18T09:00:00.000Z',
    readMinutes: 8,
    category: 'Sourcing',
    tags: ['oud', 'sustainability'],
  },
  {
    id: 'post-3',
    slug: 'layering-fragrance-like-a-perfumer',
    title: 'Layering Fragrance Like a Perfumer',
    excerpt: 'The rules worth knowing before you start combining scents from different collections.',
    content:
      'Layering is less about matching intensity and more about matching structure — a citrus-forward scent will always sit awkwardly next to something dense and resinous unless there is a bridging note...',
    coverImage: lifestylePhotos[1]!,
    author: 'Amelia Marsh',
    authorAvatar: avatarPhotos[0]!,
    publishedAt: '2026-03-27T09:00:00.000Z',
    readMinutes: 5,
    category: 'Guides',
    tags: ['layering', 'guides'],
  },
  {
    id: 'post-4',
    slug: 'inside-our-grasse-atelier',
    title: 'Inside Our Grasse Atelier',
    excerpt: 'A short visual journal from the perfume capital of the world.',
    content:
      'Grasse has been the center of French perfumery since the 16th century, when tanners began scenting their leather gloves with local jasmine and rose to mask the smell of tanning...',
    coverImage: lifestylePhotos[3]!,
    author: 'Julien Renaud',
    authorAvatar: avatarPhotos[1]!,
    publishedAt: '2026-02-14T09:00:00.000Z',
    readMinutes: 4,
    category: 'Journal',
    tags: ['atelier', 'grasse'],
  },
]
