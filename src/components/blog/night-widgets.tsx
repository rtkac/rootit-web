import { ArrowDownIcon, CheckIcon, CopyIcon, MoonIcon } from '@phosphor-icons/react'
import { useState } from 'react'

import { cn } from '#/lib/utils'
import type { Locale } from '#/paraglide/runtime'
import type { NightArticle } from './night-text'

// The things to try in the article about scrolling at night.

const solid = 'flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 button-sm text-surface transition-transform active:scale-[0.98]'

/** The most minutes on the slider fill the sky: 120 a day is 91 nights a year. */
const MAX = 120
const nightsAYear = (minutes: number) => Math.round((minutes * 365) / (8 * 60))
const SKY = Array.from({ length: nightsAYear(MAX) }, (_, i) => i)

/** Minutes of scrolling in bed on a slider, as moons: one for each night of sleep they add up to in a year. */
export function NightCost({ locale, title, text }: { locale: Locale; title: string; text: NightArticle['cost'] }) {
  const [minutes, setMinutes] = useState(45)
  const nights = nightsAYear(minutes)
  const unit = text.nights[new Intl.PluralRules(locale).select(nights)] ?? text.nights.other

  return (
    <header className="rounded-4xl bg-lilac px-4 pt-10 pb-6 text-center sm:px-8 sm:pb-8">
      <h1 className="mx-auto max-w-lg heading-3 text-balance sm:heading-2">{title}</h1>
      <label className="mx-auto mt-8 block max-w-md">
        <span className="flex items-baseline justify-between gap-4 text-left">
          <span className="title-2 text-balance">{text.label}</span>
          <span className="heading-5 whitespace-nowrap tabular-nums">
            {minutes} {text.unit}
          </span>
        </span>
        <input
          type="range"
          min={10}
          max={MAX}
          step={5}
          value={minutes}
          aria-label={text.label}
          aria-valuetext={`${minutes} ${text.unit}: ${nights} ${unit} ${text.result}`}
          onChange={(e) => setMinutes(Number(e.target.value))}
          className="mt-2 h-11 w-full cursor-pointer accent-forest"
        />
      </label>
      <div className="mx-auto mt-4 max-w-md rounded-3xl bg-foreground p-6 text-surface">
        <p className="heading-2 tabular-nums">
          {nights} {unit}
        </p>
        <p className="mt-2 title-3 text-balance">{text.result}</p>
        {/* Thirteen in a row, so the full sky is seven even rows. */}
        <div aria-hidden className="mt-6 grid grid-cols-13 justify-items-center gap-y-2">
          {SKY.map((i) => (
            <MoonIcon
              key={i}
              weight="fill"
              className={cn('size-4 transition-[color,scale] duration-500', i < nights ? 'text-amber' : 'scale-75 text-surface/20')}
            />
          ))}
        </div>
        <p className="mt-4 caption-5 text-mint">{text.moon}</p>
      </div>
      <a href="#plan" className={cn(solid, 'mx-auto mt-6 w-fit')}>
        {text.plan}
        <ArrowDownIcon weight="bold" aria-hidden />
      </a>
    </header>
  )
}

const DAY = 24 * 60
/** Minutes before lights out, in the order of the text's steps. */
const STEPS = [60, 30, 25, 20, 0]

/** The evening counted back from the time the lights go out. */
export function NightPlan({ locale, text }: { locale: Locale; text: NightArticle['plan'] }) {
  const [bedtime, setBedtime] = useState('23:00')
  const [copied, setCopied] = useState('')
  const [hours, minutes] = bedtime.split(':').map(Number)
  const clock = new Intl.DateTimeFormat(locale, { timeStyle: 'short', timeZone: 'UTC' })

  const rows = text.steps.map(([title, body], i) => {
    const at = (hours * 60 + minutes - STEPS[i] + DAY) % DAY
    // A plain space, because servers and browsers differ on the one before AM and PM.
    return { time: clock.format(at * 60_000).replace(/\s/g, ' '), title, body }
  })
  const plan = rows.map(({ time, title }) => `${time} ${title}`).join('\n')

  return (
    <div className="mt-6 rounded-3xl bg-lilac p-4 sm:p-6">
      <label className="flex flex-wrap items-center justify-between gap-3">
        <span className="title-2 text-balance">{text.label}</span>
        <input
          type="time"
          required
          value={bedtime}
          // A half typed time comes as an empty value; the last whole one stays.
          onChange={(e) => e.target.value && setBedtime(e.target.value)}
          className="min-h-11 rounded-2xl border border-line bg-surface px-4 heading-5 tabular-nums"
        />
      </label>
      <ol className="mt-4 flex flex-col gap-2">
        {rows.map(({ time, title, body }) => (
          <li key={title} className="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 sm:flex-row">
            <span className="shrink-0 rounded-full bg-butter px-3 py-1 text-center button-sm whitespace-nowrap tabular-nums sm:w-24">
              {time}
            </span>
            <div>
              <h3 className="title-3">{title}</h3>
              <p className="mt-1 body-6 text-muted">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        // Without clipboard access nothing happens, and the plan is still there to select.
        onClick={() => void navigator.clipboard?.writeText(plan).then(() => setCopied(plan))}
        className={cn(solid, 'mx-auto mt-4')}
      >
        {copied === plan ? <CheckIcon weight="bold" aria-hidden /> : <CopyIcon weight="bold" aria-hidden />}
        <span aria-live="polite">{copied === plan ? text.copied : text.copy}</span>
      </button>
    </div>
  )
}
