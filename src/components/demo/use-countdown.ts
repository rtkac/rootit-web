import { useEffect, useRef, useState } from 'react'

/** Counts down `seconds` and calls `onEnd` once. Returns the seconds still to go, with fractions. */
export function useCountdown(seconds: number, onEnd: () => void) {
  const [left, setLeft] = useState(seconds)
  const end = useRef(onEnd)
  end.current = onEnd

  useEffect(() => {
    const until = Date.now() + seconds * 1000
    const id = setInterval(() => {
      const next = Math.max(0, (until - Date.now()) / 1000)
      setLeft(next)
      if (next > 0) return
      clearInterval(id)
      end.current()
    }, 100)
    return () => clearInterval(id)
  }, [seconds])

  return left
}
