import { useCallback, useEffect, useRef, useState } from 'react'

// The app's shared curves (rootit: theme/motion.ts). As classes they are ease-app-out, ease-app-in-out and ease-app-sheet
// (src/styles.css); here they are for what moves frame by frame.

/** A CSS cubic-bezier as a function of the time passed, both 0 to 1. */
const bezier = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3
  let low = 0
  let high = 1
  for (let i = 0; i < 20; i++) {
    const t = (low + high) / 2
    if (at(x1, x2, t) < x) low = t
    else high = t
  }
  return at(y1, y2, low)
}
const EASE_OUT = bezier(0.23, 1, 0.32, 1)
const EASE_IN_OUT = bezier(0.77, 0, 0.175, 1)

/** How far one minute is on the dial's edge: 1.2 degrees of a 350 pt radius. */
const MINUTE = (350 * 1.2 * Math.PI) / 180

/** How many times smaller the phone is drawn than its 390 pt screen. */
const scaleOf = (el: Element) => el.getBoundingClientRect().width / 390

/** The dial: it turns to a tapped length, follows a drag and settles on the nearest minute. */
export function useDial(picked: number, max: number, onPick?: (minutes: number) => void) {
  // Between two minutes while the wheel turns.
  const [value, setValue] = useState(picked)
  const shown = useRef(picked)
  const frame = useRef(0)
  const grab = useRef<{ x: number; from: number; perMinute: number; last: number } | null>(null)

  const show = (minutes: number) => {
    shown.current = minutes
    setValue(minutes)
  }
  const turn = useCallback((to: number, ms: number, ease: (x: number) => number) => {
    cancelAnimationFrame(frame.current)
    const from = shown.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    frame.current = requestAnimationFrame(function tick(now) {
      const part = still ? 1 : Math.min(1, Math.max(0, (now - start) / ms))
      show(part === 1 ? to : from + (to - from) * ease(part))
      if (part < 1) frame.current = requestAnimationFrame(tick)
    })
  }, [])

  useEffect(() => {
    if (!grab.current && shown.current !== picked) turn(picked, 280, EASE_IN_OUT)
  }, [picked, turn])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const end = () => {
    if (!grab.current) return
    turn(grab.current.last, 400, EASE_OUT)
    grab.current = null
  }
  const handlers = onPick && {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0) return
      cancelAnimationFrame(frame.current)
      e.currentTarget.setPointerCapture(e.pointerId)
      grab.current = { x: e.clientX, from: shown.current, perMinute: MINUTE * scaleOf(e.currentTarget), last: picked }
    },
    onPointerMove: (e: React.PointerEvent) => {
      const from = grab.current
      if (!from) return
      const minutes = Math.max(1, Math.min(max, from.from - (e.clientX - from.x) / from.perMinute))
      show(minutes)
      const nearest = Math.round(minutes)
      if (nearest === from.last) return
      from.last = nearest
      onPick(nearest)
    },
    onPointerUp: end,
    onPointerCancel: end,
  }
  return { value, handlers }
}

/** A drawer swiped down from its top area: past 120 pt, or flicked, it closes; otherwise it goes back up. */
export function useSwipeDown(onClose?: () => void) {
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const grab = useRef<{ y: number; scale: number; speed: number; lastY: number; lastAt: number; moving: boolean } | null>(null)

  const end = (cancelled: boolean) => {
    const from = grab.current
    grab.current = null
    setDragging(false)
    if (!from?.moving) return
    if (!cancelled && (drag > 120 || from.speed > 900)) onClose?.()
    else setDrag(0)
  }
  const handlers = onClose && {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0) return
      grab.current = { y: e.clientY, scale: scaleOf(e.currentTarget), speed: 0, lastY: e.clientY, lastAt: e.timeStamp, moving: false }
    },
    onPointerMove: (e: React.PointerEvent) => {
      const from = grab.current
      if (!from) return
      // The mouse button was let go outside the drawer.
      if (e.buttons === 0) return end(true)
      const by = (e.clientY - from.y) / from.scale
      if (!from.moving) {
        if (by < 10) return
        from.moving = true
        setDragging(true)
        // Only now, so a plain tap still reaches the close button.
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      const ms = e.timeStamp - from.lastAt
      if (ms > 0) from.speed = ((e.clientY - from.lastY) / from.scale / ms) * 1000
      from.lastY = e.clientY
      from.lastAt = e.timeStamp
      setDrag(Math.max(0, by))
    },
    onPointerUp: () => end(false),
    onPointerCancel: () => end(true),
  }
  return { drag, dragging, handlers }
}
