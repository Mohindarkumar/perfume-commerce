import { bottlePhotos } from '@/mocks/generators/unsplashImages'

export interface MegaMenuLink {
  label: string
  href: string
}

export interface MegaMenuColumn {
  heading: string
  links: MegaMenuLink[]
}

export interface MegaMenuFeature {
  title: string
  image: string
  href: string
}

export interface NavItem {
  label: string
  href: string
  columns?: MegaMenuColumn[]
  feature?: MegaMenuFeature
}

export const primaryNav: NavItem[] = [
  {
    label: 'Shop',
    href: '/shop',
    columns: [
      {
        heading: 'Collections',
        links: [
          { label: 'Signature Line', href: '/collections/signature' },
          { label: 'Rare & Limited', href: '/collections/rare' },
          { label: 'Travel Editions', href: '/collections/travel' },
          { label: 'Gift Sets', href: '/collections/gifts' },
        ],
      },
      {
        heading: 'By Family',
        links: [
          { label: 'Woody & Amber', href: '/shop?family=woody-amber' },
          { label: 'Floral', href: '/shop?family=floral' },
          { label: 'Oriental', href: '/shop?family=oriental' },
          { label: 'Citrus & Aromatic', href: '/shop?family=citrus-aromatic' },
        ],
      },
      {
        heading: 'Best Sellers',
        links: [
          { label: 'Noir Absolu', href: '/product/noir-absolu' },
          { label: 'Velvet Oud', href: '/product/velvet-oud' },
          { label: 'Bone & Bergamot', href: '/product/bone-and-bergamot' },
        ],
      },
    ],
    feature: {
      title: 'The Winter Atelier',
      image: bottlePhotos[3]!,
      href: '/collections/winter-atelier',
    },
  },
  {
    label: 'Categories',
    href: '/categories',
    columns: [
      {
        heading: 'For Her',
        links: [
          { label: 'Eau de Parfum', href: '/categories/for-her/eau-de-parfum' },
          { label: 'Body Mist', href: '/categories/for-her/body-mist' },
        ],
      },
      {
        heading: 'For Him',
        links: [
          { label: 'Eau de Parfum', href: '/categories/for-him/eau-de-parfum' },
          { label: 'Aftershave', href: '/categories/for-him/aftershave' },
        ],
      },
      {
        heading: 'Unisex',
        links: [{ label: 'Genderless Fragrance', href: '/categories/unisex' }],
      },
    ],
  },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Journal', href: '/blog' },
]

export const footerLinks = {
  shop: [
    { label: 'All Fragrances', href: '/shop' },
    { label: 'Collections', href: '/collections' },
    { label: 'Gift Cards', href: '/gift-cards' },
    { label: 'Store Locator', href: '/store-locator' },
  ],
  about: [
    { label: 'Our Story', href: '/our-story' },
    { label: 'Ingredients', href: '/ingredients' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Journal', href: '/blog' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Shipping Policy', href: '/policies/shipping' },
    { label: 'Return Policy', href: '/policies/returns' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/policies/privacy' },
    { label: 'Terms of Service', href: '/policies/terms' },
    { label: 'Cookie Policy', href: '/policies/cookies' },
  ],
}
