import { useEffect, useRef, useState } from 'react'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { Plan, Today } from './screens'
import { StatusBar } from './status-bar'
import { slide, TabBar } from './tab-bar'

// Screens are drawn at the design canvas size and scaled to fit the phone.
const WIDTH = 390

// Left to right, as in the app: Plan is one swipe left of Today.
const PAGES = [
  { id: 'plan', Screen: Plan },
  { id: 'today', Screen: Today },
] as const
const LAST = PAGES.length - 1

/** The app's pager: pages follow a finger or mouse drag, then settle on one. */
function useSwipe(index: number, setIndex: (i: number) => void, scale: number) {
  // How far the pages are dragged, in pages. Null while nobody is dragging.
  const [drag, setDrag] = useState<number | null>(null)
  const start = useRef<{ x: number; y: number; at: number; dragging: boolean } | null>(null)

  const moved = (fromX: number, x: number) => (fromX - x) / (WIDTH * scale)
  const end = (e: React.PointerEvent, cancelled = false) => {
    const from = start.current
    start.current = null
    if (!from?.dragging) return
    setDrag(null)
    if (cancelled) return
    const by = moved(from.x, e.clientX)
    const flick = Math.abs(from.x - e.clientX) / (e.timeStamp - from.at) > 0.5
    if (flick || Math.abs(by) > 0.35) setIndex(Math.max(0, Math.min(LAST, index + Math.sign(by))))
  }

  const handlers = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button === 0) start.current = { x: e.clientX, y: e.clientY, at: e.timeStamp, dragging: false }
    },
    onPointerMove: (e: React.PointerEvent) => {
      const from = start.current
      if (!from) return
      // The mouse button was let go outside the phone.
      if (e.buttons === 0) return end(e, true)
      if (!from.dragging) {
        const dx = Math.abs(e.clientX - from.x)
        const dy = Math.abs(e.clientY - from.y)
        // Mostly vertical movement is a scroll, not a swipe.
        if (dy > 14 && dy > dx) start.current = null
        if (dx <= 12 || dx <= dy) return
        from.dragging = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      let p = index + moved(from.x, e.clientX)
      // Resistance past the first and last page.
      if (p < 0) p *= 0.3
      else if (p > LAST) p = LAST + (p - LAST) * 0.3
      setDrag(p - index)
    },
    onPointerUp: (e: React.PointerEvent) => end(e),
    onPointerCancel: (e: React.PointerEvent) => end(e, true),
  }

  return { progress: index + (drag ?? 0), dragging: drag !== null, handlers }
}

export function Demo() {
  const [tab, setTab] = useState<'today' | 'plan'>('today')
  const [scale, setScale] = useState(0.9)
  const frame = useRef<HTMLDivElement>(null)
  const index = PAGES.findIndex((p) => p.id === tab)
  const { progress, dragging, handlers } = useSwipe(index, (i) => setTab(PAGES[i].id), scale)

  useEffect(() => {
    const el = frame.current!
    // The exact width, not the rounded clientWidth, so no gap opens at the right edge.
    const fit = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / WIDTH))
    fit.observe(el)
    return () => fit.disconnect()
  }, [])

  return (
    <div className="flex flex-col items-center">
      <div role="group" aria-label={m.demo_label()} className="relative aspect-[692/1424] w-full max-w-[375px]">
        {/* The shadow sits behind the phone, so it does not darken the screen */}
        <div aria-hidden className="absolute inset-0 rounded-[17%/8.3%] shadow-2xl shadow-forest/30" />
        {/* The screen's place inside phone-frame.webp */}
        <div ref={frame} className="absolute top-[1.826%] left-[4.48%] h-[96.35%] w-[91.04%] overflow-hidden rounded-[14%/6.4%] bg-black">
          <div className="app app-bg absolute top-0 left-0 h-[850px] w-[390px] origin-top-left" style={{ transform: `scale(${scale})` }}>
            <StatusBar />
            <div {...handlers} className="absolute inset-0 touch-pan-y select-none [&_img]:pointer-events-none">
              {PAGES.map(({ id, Screen }, i) => (
                <div
                  key={id}
                  inert={id !== tab}
                  className={cn('absolute inset-0 transition-transform', slide, dragging && 'transition-none')}
                  style={{ transform: `translateX(${(i - progress) * 100}%)` }}
                >
                  <Screen />
                </div>
              ))}
            </div>

            <TabBar tab={tab} progress={progress} dragging={dragging} onSelect={setTab} />
          </div>
        </div>
        {/* Phone body and Dynamic Island, see-through where the screen is */}
        <img
          src="/img/phone-frame.webp"
          alt=""
          width={692}
          height={1424}
          draggable={false}
          className="pointer-events-none relative h-full w-full select-none"
        />
      </div>
    </div>
  )
}
