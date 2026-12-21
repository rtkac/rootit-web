import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'

import { Today } from '#/components/demo/screens'
import { StatusBar } from '#/components/demo/status-bar'
import { TabBar } from '#/components/demo/tab-bar'
import type { Locale } from '#/paraglide/runtime'
import { type Activity, type ActivityId, type CategoryId, type ClipText, DONE_TODAY, Earn, Length, Timer } from './app-clip'
import CLIP from './clip-text.json'

const WIDTH = 390
const START_BALANCE = 30
/** Every timer takes this long here, whatever length is picked, so nobody has to wait. */
const RUN_MS = 4000
/** How long the sheet takes to slide down, as in its animation classes. */
const CLOSE_MS = 400

export type DemoText = {
  label: string
  reset: string
  captions: Record<Step, string>
  /** The app's "How long would you like to …?" for each activity. */
  questions: Partial<Record<ActivityId, string>>
}

export type DemoGroup = {
  category: CategoryId
  activities: readonly Activity[]
}

type Step = 'pick' | 'length' | 'timer' | 'done' | 'today'

/** The most minutes one timer of each activity may have (rootit: economy/limits.ts). */
const MAX: Record<ActivityId, number> = {
  walk: 90,
  run: 90,
  workout: 90,
  stretch: 30,
  'dog-walk': 90,
  cycling: 120,
  yoga: 75,
  swim: 90,
  focus: 90,
  meditate: 30,
  journal: 30,
  breathe: 15,
  draw: 90,
  work: 120,
  reading: 90,
  study: 120,
  practice: 90,
  language: 45,
  music: 90,
  'wind-down': 30,
  nap: 30,
  tidy: 60,
  meal: 60,
  cooking: 90,
  family: 120,
  call: 60,
}

/** The app's Earn flow to try, with only the categories the article is about. The first group and its first activity open it. */
export function EarnDemo({ locale, text, groups }: { locale: Locale; text: DemoText; groups: DemoGroup[] }) {
  const t: ClipText = CLIP[locale]
  const [step, setStep] = useState<Step>('pick')
  const [category, setCategory] = useState(groups[0].category)
  const [id, setId] = useState<ActivityId>(groups[0].activities[0][0])
  const [minutes, setMinutes] = useState(15)
  const [earned, setEarned] = useState(0)
  const [part, setPart] = useState(0)
  // The How long sheet stays mounted while it slides away.
  const [closing, setClosing] = useState(false)
  const [scale, setScale] = useState(0.8)
  const frame = useRef<HTMLDivElement>(null)
  const shown = groups.find((group) => group.category === category)!
  const art = groups.flatMap((group) => group.activities).find(([activity]) => activity === id)![1]

  useEffect(() => {
    const fit = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / WIDTH))
    fit.observe(frame.current!)
    return () => fit.disconnect()
  }, [])

  useEffect(() => {
    if (step !== 'timer') return
    const startedAt = Date.now()
    const tick = setInterval(() => {
      const done = (Date.now() - startedAt) / RUN_MS
      setPart(Math.min(1, done))
      if (done < 1) return
      setEarned((total) => total + minutes)
      setStep('done')
    }, 50)
    return () => clearInterval(tick)
  }, [step, minutes])

  useEffect(() => {
    if (!closing) return
    const gone = setTimeout(() => {
      setClosing(false)
      setStep('pick')
    }, CLOSE_MS)
    return () => clearTimeout(gone)
  }, [closing])

  const pick = (next: ActivityId) => {
    setId(next)
    // 15 is the app's default, which every activity here allows.
    setMinutes(15)
    setStep('length')
  }

  return (
    <figure className="mt-6 flex flex-col items-center gap-4 rounded-4xl bg-mint px-4 py-8">
      <div role="group" aria-label={text.label} className="relative aspect-[692/1424] w-full max-w-[360px]">
        <div ref={frame} className="absolute top-[1.826%] left-[4.48%] h-[96.35%] w-[91.04%] overflow-hidden rounded-[14%/6.4%] bg-black">
          <div className="app app-bg absolute top-0 left-0 h-[850px] w-[390px] origin-top-left" style={{ transform: `scale(${scale})` }}>
            <StatusBar />
            {(step === 'pick' || step === 'length') && (
              <div inert={step === 'length'} className="absolute inset-0">
                <Earn
                  t={t}
                  activities={shown.activities}
                  selected={category}
                  enabled={groups.map((group) => group.category)}
                  onCategory={setCategory}
                  onPick={pick}
                />
              </div>
            )}
            {step === 'length' && (
              <Length
                t={t}
                art={art}
                name={t.activities[id]}
                question={text.questions[id]!}
                picked={minutes}
                max={MAX[id]}
                closing={closing}
                onPick={setMinutes}
                onStart={() => {
                  setPart(0)
                  setStep('timer')
                }}
                onClose={() => setClosing(true)}
              />
            )}
            {(step === 'timer' || step === 'done') && (
              <Timer
                t={t}
                art={art}
                name={t.activities[id]}
                minutes={minutes}
                earnedToday={DONE_TODAY + earned}
                part={part}
                done={step === 'done'}
                closing={false}
                onFinish={() => setStep('today')}
              />
            )}
            {step === 'today' && (
              <div inert className="absolute inset-0 isolate">
                <Today ready={START_BALANCE + earned} later={0} />
                <TabBar tab="today" progress={1} />
              </div>
            )}
          </div>
        </div>
        <img src="/img/phone-frame.webp" alt="" width={692} height={1424} className="pointer-events-none relative h-full w-full" />
      </div>
      <figcaption className="flex min-h-12 items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setClosing(false)
            setStep('pick')
          }}
          aria-label={text.reset}
          title={text.reset}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface transition-transform active:scale-[0.98]"
        >
          <ArrowCounterClockwiseIcon weight="bold" aria-hidden />
        </button>
        <span aria-live="polite" className="body-5 text-muted">
          {text.captions[step]}
        </span>
      </figcaption>
    </figure>
  )
}
