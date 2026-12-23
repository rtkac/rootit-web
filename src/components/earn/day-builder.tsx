import { useState } from 'react'

import CLIP from '#/components/blog/clip-text.json'
import { icon } from '#/components/demo/data'
import { cn } from '#/lib/utils'
import type { Locale } from '#/paraglide/runtime'
import type { EarnPage } from './earn-text'

// Activities of the app, each with the minutes one might give it. All are well inside the app's limits.
const ACTIVITIES = [
  ['walk', 20],
  ['reading', 30],
  ['study', 30],
  ['workout', 30],
  ['journal', 10],
  ['breathe', 5],
] as const

/** Tap what you might do today and see the minutes it earns: a minute for a minute. */
export function DayBuilder({ locale, text }: { locale: Locale; text: EarnPage['day'] }) {
  const [picked, setPicked] = useState<string[]>(['walk', 'reading'])
  const total = ACTIVITIES.reduce((sum, [id, minutes]) => sum + (picked.includes(id) ? minutes : 0), 0)

  return (
    <div className="mt-6 rounded-4xl bg-mint p-4 sm:p-6">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {ACTIVITIES.map(([id, minutes]) => {
          const on = picked.includes(id)
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setPicked(on ? picked.filter((other) => other !== id) : [...picked, id])}
                className={cn(
                  'flex w-full flex-col items-center gap-2 rounded-3xl border-2 bg-surface p-4 transition-[border-color,scale] active:scale-[0.98]',
                  on ? 'border-forest' : 'border-transparent',
                )}
              >
                <img src={icon(id)} alt="" width={48} height={48} loading="lazy" className="size-12" />
                <span className="title-4">{CLIP[locale].activities[id]}</span>
                <span className="caption-4 text-muted tabular-nums">
                  {minutes} {text.unit}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="mt-4 rounded-3xl bg-forest p-6 text-center text-surface">
        <span className="block body-6">{text.total}</span>
        <span className="mt-1 block heading-3 tabular-nums">
          {total} {text.unit}
        </span>
      </p>
    </div>
  )
}
