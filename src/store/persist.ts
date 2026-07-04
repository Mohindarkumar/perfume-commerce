export function loadPersistedState<T>(key: string): T | undefined {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : undefined
  } catch {
    return undefined
  }
}

export function savePersistedState<T>(key: string, state: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(state))
  } catch {
    // Ignore write failures (private browsing, quota exceeded, etc.)
  }
}
