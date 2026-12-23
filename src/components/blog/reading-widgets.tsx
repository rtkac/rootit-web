import { ArrowCounterClockwiseIcon, ArrowRightIcon, CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { useState } from 'react'

import { icon } from '#/components/demo/data'
import { cn } from '#/lib/utils'
import type { Locale } from '#/paraglide/runtime'
import type { Forms, ReadingArticle } from './reading-text'

// The things to try in the article about reading.

const chip = 'min-h-11 rounded-full border px-4 py-2 text-left body-5 transition-[background-color,border-color,scale] active:scale-[0.98]'
const chipOn = 'border-forest bg-forest text-surface'
const chipOff = 'border-line bg-surface hover:bg-raised'
const solid = 'flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 button-sm text-surface transition-transform active:scale-[0.98]'

/** A book of four pages and an end, turned by hand. */
export function PageTurner({ title, text }: { title: string; text: ReadingArticle['book'] }) {
  const [page, setPage] = useState(0)
  const ended = page === text.pages.length

  return (
    <header className="rounded-4xl bg-sky px-4 pt-10 pb-8 text-center sm:px-8">
      <h1 className="mx-auto max-w-lg heading-3 text-balance sm:heading-2">{title}</h1>
      <p className="mx-auto mt-4 max-w-sm title-3 text-balance text-muted">{text.lead}</p>
      <div role="group" aria-label={text.label} className="mx-auto mt-8 max-w-sm perspective-distant">
        {/* The page under this one, and the one under that. */}
        <div className="relative before:absolute before:inset-x-3 before:-bottom-2 before:h-8 before:rounded-3xl before:bg-surface/60">
          <div
            key={page}
            className="page-turn relative flex min-h-64 origin-left flex-col items-center justify-center gap-4 rounded-3xl bg-surface p-6 shadow-xl shadow-forest/10"
          >
            <img src={icon(ended ? 'check' : 'reading')} alt="" width={56} height={56} className="size-14" />
            <p aria-live="polite" className="title-1 text-balance">
              {ended ? text.end : text.pages[page]}
            </p>
          </div>
        </div>
      </div>
      <div aria-hidden className="mt-6 flex justify-center gap-2">
        {text.pages.map((line, i) => (
          <span key={line} className={cn('h-2 w-8 rounded-full', i < page ? 'bg-forest' : 'bg-surface')} />
        ))}
      </div>
      <button type="button" onClick={() => setPage(ended ? 0 : page + 1)} className={cn(solid, 'mx-auto mt-4')}>
        {ended ? <ArrowCounterClockwiseIcon weight="bold" aria-hidden /> : null}
        {ended ? text.again : text.turn}
        {ended ? null : <ArrowRightIcon weight="bold" aria-hidden />}
      </button>
    </header>
  )
}

/** Statements to tick. It answers with a kind word, never with a score. */
export function SelfCheck({ text }: { text: ReadingArticle['check'] }) {
  const [ticked, setTicked] = useState<number[]>([])
  const result = ticked.length === 0 ? 0 : ticked.length < 3 ? 1 : 2

  return (
    <div className="mt-6 rounded-3xl bg-raised p-4 sm:p-6">
      <p className="title-3">{text.lead}</p>
      <ul className="mt-4 flex flex-col gap-2">
        {text.items.map((item, i) => {
          const on = ticked.includes(i)
          return (
            <li key={item}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setTicked(on ? ticked.filter((n) => n !== i) : [...ticked, i])}
                className={cn(chip, 'flex w-full items-center justify-between gap-3 rounded-2xl', on ? chipOn : chipOff)}
              >
                {item}
                <CheckIcon weight="bold" aria-hidden className={cn('shrink-0 transition-opacity', !on && 'opacity-0')} />
              </button>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" className="mt-4 rounded-2xl bg-mint p-4 body-3">
        {text.results[result]}
      </p>
    </div>
  )
}

/** One "when this, then that" sentence, built from two taps. */
export function PlanBuilder({ text }: { text: ReadingArticle['plan'] }) {
  const [when, setWhen] = useState(0)
  const [then, setThen] = useState(0)
  const [copied, setCopied] = useState('')
  const sentence = `${text.when[when]}, ${text.then[then]}`

  const group = (label: string, options: string[], picked: number, pick: (i: number) => void) => (
    <fieldset>
      <legend className="caption-3 text-forest">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option, i) => (
          <button
            type="button"
            key={option}
            aria-pressed={i === picked}
            onClick={() => pick(i)}
            className={cn(chip, i === picked ? chipOn : chipOff)}
          >
            {option.replace(/\.$/, '')}
          </button>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-4 sm:p-6">
      {group(text.whenLabel, text.when, when, setWhen)}
      {group(text.thenLabel, text.then, then, setThen)}
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-butter p-6 text-center">
        <p aria-live="polite" className="heading-5 text-balance">
          {sentence}
        </p>
        <button
          type="button"
          // Without clipboard access nothing happens, and the sentence is still there to select.
          onClick={() => void navigator.clipboard?.writeText(sentence).then(() => setCopied(sentence))}
          className={solid}
        >
          {copied === sentence ? <CheckIcon weight="bold" aria-hidden /> : <CopyIcon weight="bold" aria-hidden />}
          <span aria-live="polite">{copied === sentence ? text.copied : text.copy}</span>
        </button>
      </div>
    </div>
  )
}

const WORDS_A_MINUTE = 200
const WORDS_A_PAGE = 300
const WORDS_A_BOOK = 90_000

/** Minutes a day on a slider, as pages a week and books a year. */
export function ReadingCalculator({ locale, text }: { locale: Locale; text: ReadingArticle['calc'] }) {
  const [minutes, setMinutes] = useState(20)
  const plural = new Intl.PluralRules(locale)
  const number = new Intl.NumberFormat(locale)
  const results: [number, Forms][] = [
    [Math.round((minutes * WORDS_A_MINUTE * 7) / WORDS_A_PAGE), text.pages],
    [Math.round((minutes * WORDS_A_MINUTE * 365) / WORDS_A_BOOK), text.books],
  ]

  return (
    <div className="mt-6 rounded-3xl bg-lilac p-4 sm:p-6">
      <label className="flex items-baseline justify-between gap-4">
        <span className="title-3">{text.label}</span>
        <span className="heading-5 whitespace-nowrap tabular-nums">
          {minutes} {text.perDay}
        </span>
      </label>
      <input
        type="range"
        min={5}
        max={90}
        step={5}
        value={minutes}
        aria-label={text.label}
        aria-valuetext={`${minutes} ${text.perDay}`}
        onChange={(e) => setMinutes(Number(e.target.value))}
        className="mt-2 h-11 w-full cursor-pointer accent-forest"
      />
      <dl className="mt-2 grid grid-cols-2 gap-2">
        {results.map(([value, forms]) => (
          <div key={forms.other} className="flex flex-col-reverse justify-end rounded-2xl bg-surface p-4 text-center">
            <dt className="body-6 text-muted">{forms[plural.select(value)] ?? forms.other}</dt>
            <dd className="heading-3 tabular-nums">{number.format(value)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 rounded-2xl bg-mint p-4 body-3">
        {text.earn[0]} {minutes} {text.earn[1]}
      </p>
      <p className="mt-4 caption-5 text-muted">{text.note}</p>
    </div>
  )
}
