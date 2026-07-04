// Real Unsplash photography (verified, hotlink-safe CDN URLs) used in place of the
// original generated SVG placeholders. IDs are stable Unsplash CDN identifiers.
function unsplashUrl(id: string, params = 'w=1200&q=80&auto=format&fit=crop') {
  return `https://images.unsplash.com/photo-${id}?${params}`
}

export const BOTTLE_PHOTO_IDS = [
  '1541643600914-78b084683601',
  '1592945403244-b3fbafd7f539',
  '1523293182086-7651a899d37f',
  '1585386959984-a4155224a1ad',
  '1587017539504-67cfbddac569',
  '1608528577891-eb055944f2e7',
]

export const bottlePhotos = BOTTLE_PHOTO_IDS.map((id) => unsplashUrl(id))

export const AVATAR_PHOTO_IDS = [
  '1494790108377-be9c29b29330',
  '1500648767791-00dcc994a43e',
  '1517841905240-472988babdf9',
  '1506794778202-cad84cf45f1d',
  '1544005313-94ddf0286df2',
  '1519085360753-af0119f7cbe7',
]

export const avatarPhotos = AVATAR_PHOTO_IDS.map((id) =>
  unsplashUrl(id, 'w=200&h=200&q=80&auto=format&fit=crop&crop=faces'),
)

export const LIFESTYLE_PHOTO_IDS = [
  '1487412947147-5cebf100ffc2', // beauty application
  '1522335789203-aabd1fc54bc9', // cosmetics flatlay
  '1596462502278-27bfdc403348', // cosmetics flatlay
  '1525310072745-f49212b5ac6d', // pink bloom
  '1465146344425-f00d5f5c8f07', // wildflower field
]

export const lifestylePhotos = LIFESTYLE_PHOTO_IDS.map((id) => unsplashUrl(id))

// A blended pool of bottle + lifestyle imagery for hero banners/brand/collection cards.
export const heroPhotos = [...bottlePhotos, ...lifestylePhotos]

export function pickByIndex<T>(items: T[], index: number): T {
  return items[index % items.length] as T
}
