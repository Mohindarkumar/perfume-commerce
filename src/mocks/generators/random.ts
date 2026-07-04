// Deterministic PRNG so mock data is stable across renders/reloads.
export function createSeededRandom(seed: number) {
  let state = seed
  return function next() {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)] as T
}

export function pickMany<T>(items: T[], count: number, random: () => number): T[] {
  const pool = [...items]
  const result: T[] = []
  for (let i = 0; i < count && pool.length > 0; i++) {
    const index = Math.floor(random() * pool.length)
    result.push(pool.splice(index, 1)[0] as T)
  }
  return result
}

export function randomInt(min: number, max: number, random: () => number) {
  return Math.floor(random() * (max - min + 1)) + min
}

export function randomFloat(min: number, max: number, decimals: number, random: () => number) {
  const value = random() * (max - min) + min
  return Number(value.toFixed(decimals))
}

export function daysAgo(days: number) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}
