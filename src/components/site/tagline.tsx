import { useEffect, useRef } from 'react'

import { m } from '#/paraglide/messages'

/** Words light up one at a time as they cross a line two thirds down the screen. */
export function Tagline() {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const words = [...el.querySelectorAll<HTMLElement>('[data-word]')]
    // The huge top margin keeps words that already passed the line counted as lit.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.target as HTMLElement).dataset.dim = String(!e.isIntersecting)
      },
      { rootMargin: '100000px 0px -35% 0px' },
    )
    words.forEach((w, i) => {
      w.style.transitionDelay = `${(i % 5) * 60}ms`
      io.observe(w)
    })
    return () => io.disconnect()
  }, [])

  return (
    <section className="mx-auto flex min-h-[60svh] max-w-3xl items-center px-6 py-24">
      <p ref={ref} className="mx-auto max-w-[680px] text-center heading-3 md:heading-2">
        {[m.tagline1(), m.tagline2()].map((line) => (
          <span key={line} className="block text-balance">
            {line.split(' ').map((word, i) => (
              <span key={i}>
                <span data-word className="transition-opacity duration-500 data-[dim=true]:opacity-30">
                  {word}
                </span>{' '}
              </span>
            ))}
          </span>
        ))}
      </p>
    </section>
  )
}
