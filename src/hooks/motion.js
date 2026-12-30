import { useEffect, useState } from 'react'
export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const change = () => set(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  return reduced
}
