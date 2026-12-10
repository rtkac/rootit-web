import { useEffect, useRef, useState } from 'react'

import { cn } from '#/lib/utils'

/** Rises into view once. Content stays visible when JavaScript never runs. */
export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return
    setHidden(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setHidden(false)
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-700',
        hidden && 'translate-y-8 opacity-0 motion-reduce:translate-y-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
