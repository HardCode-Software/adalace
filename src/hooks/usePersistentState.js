import { useEffect, useState } from 'react'

// useState that survives reloads. Storage can be unavailable, so every access is guarded.
export function usePersistentState(key, getInitial) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) ?? getInitial()
    } catch {
      return getInitial()
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* ignore */
    }
  }, [key, value])

  return [value, setValue]
}
