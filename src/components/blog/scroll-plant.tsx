import { useEffect, useState } from 'react'

const STAGES = 5

/** The plant in the corner grows as the article is read, so it also shows how much is left. */
export function ScrollPlant({ target, label }: { target: React.RefObject<HTMLElement | null>; label: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const el = target.current
      if (!el) return
      const { top, height } = el.getBoundingClientRect()
      const distance = height - window.innerHeight
      setProgress(distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 1)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [target])

  const stage = Math.min(STAGES, Math.floor(progress * STAGES) + 1)
  const percent = Math.round(progress * 100)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="pointer-events-none fixed right-3 bottom-3 z-30 flex flex-col items-center rounded-3xl border border-line bg-surface/90 p-2 shadow-lg shadow-forest/10 backdrop-blur-xl sm:right-6 sm:bottom-6 sm:p-3"
    >
      <div className="relative size-12 sm:size-24">
        {/* All stages are loaded up front, so growing never flickers. */}
        {Array.from({ length: STAGES }, (_, i) => (
          <img
            key={i}
            src={`/img/rootit_plant_stage_${i + 1}.png`}
            alt=""
            width={512}
            height={512}
            className={`absolute inset-0 size-full origin-bottom transition-[opacity,scale] duration-500 ${i + 1 === stage ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}
          />
        ))}
      </div>
      <div className="mt-1 h-1.5 w-12 overflow-hidden rounded-full bg-raised sm:w-24">
        <div className="h-full origin-left rounded-full bg-leaf" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <span className="mt-1 caption-4 text-muted tabular-nums">{percent}%</span>
    </div>
  )
}
