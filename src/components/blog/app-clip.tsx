import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { icon, TODAY } from '#/components/demo/data'
import { Today } from '#/components/demo/screens'
import { StatusBar } from '#/components/demo/status-bar'
import { TabBar } from '#/components/demo/tab-bar'
import { duration, Duration, Svg } from '#/components/demo/ui'
import { cn } from '#/lib/utils'
import type { Locale } from '#/paraglide/runtime'
import CLIP from './clip-text.json'

// The app's Earn, How long and Timer screens, measured on a 390 x 850 pt phone (rootit: app/earn.tsx,
// components/app/earn, components/app/dial-sheet.tsx and app/timer.tsx). Strings and icons come from the app too.
const WIDTH = 390
// How long opens on the app's default; then 10 is tapped and the dial turns to it.
const DEFAULT = 15
const EARNED = 10
const BEFORE = 30
export const DONE_TODAY = TODAY.filter((e) => e.done).reduce((sum, e) => sum + e.minutes, 0)

export type Scene = 'today' | 'earn' | 'length' | 'timer' | 'done' | 'after'
const STEPS: { id: Scene; ms: number }[] = [
  { id: 'today', ms: 1500 },
  { id: 'earn', ms: 1800 },
  { id: 'length', ms: 2800 },
  { id: 'timer', ms: 3600 },
  { id: 'done', ms: 2800 },
  { id: 'after', ms: 2200 },
]

export type ClipText = (typeof CLIP)['en']
const fill = (text: string, values: Record<string, string>) => text.replace(/{{(\w+)}}/g, (_, key) => values[key])

const amber = 'bg-linear-135 from-[#ffc15e] to-[#ff8a5b] text-[#1b1006] shadow-[0_10px_32px_rgba(255,150,80,0.32)]'
const round = 'flex shrink-0 items-center justify-center rounded-full border'

/** A finger tapping the screen, shortly before the next one opens. */
const Touch = ({ x, y, after }: { x: number; y: number; after: number }) => (
  <span
    className="absolute z-40 -mt-[26px] -ml-[26px] size-[52px] animate-in rounded-full border-2 border-[#fff]/70 bg-[#fff]/30 duration-300 fade-in-0 fill-mode-backwards zoom-in-150"
    style={{ left: x, top: y, animationDelay: `${after}ms` }}
  />
)

const CATEGORIES = [
  ['all', 29],
  ['move', 8],
  ['mind', 6],
  ['learn', 5],
  ['rest', 7],
  ['out', 3],
] as const
const move = 'bg-[#6ab7ff]/[.16]'
const mind = 'bg-[#a98bff]/[.16]'
const ACTIVITIES = [
  ['walk', 'walk', move],
  ['run', 'run', move],
  ['workout', 'workout', move],
  ['stretch', 'stretch', move],
  ['dog-walk', 'dogwalk', move],
  ['cycling', 'cycling', move],
  ['yoga', 'yoga', move],
  ['swim', 'swim', move],
  ['focus', 'focus', mind],
  ['meditate', 'meditate', mind],
  ['journal', 'journal', mind],
  ['breathe', 'breathe', mind],
] as const
const learn = 'bg-[#ffc15e]/[.16]'
/** The rest of Mind, and Learn. The clip's grid never scrolls this far, so only the demos show them. */
const MORE_ACTIVITIES = [
  ['draw', 'draw', mind],
  ['work', 'work', mind],
  ['reading', 'reading', learn],
  ['study', 'study', learn],
  ['practice', 'practice', learn],
  ['language', 'language', learn],
  ['music', 'music', learn],
] as const
const rest = 'bg-[#ff8a5b]/[.15]'
/** Rest, for the demos too. */
const REST_ACTIVITIES = [
  ['wind-down', 'winddown', rest],
  ['nap', 'nap', rest],
  ['tidy', 'tidy', rest],
  ['meal', 'meal', rest],
  ['cooking', 'cooking', rest],
  ['family', 'family', rest],
  ['call', 'call', rest],
] as const
export type Activity = (typeof ACTIVITIES)[number] | (typeof MORE_ACTIVITIES)[number] | (typeof REST_ACTIVITIES)[number]
export type ActivityId = Activity[0]
export type CategoryId = keyof ClipText['categories']
export { ACTIVITIES, MORE_ACTIVITIES, REST_ACTIVITIES }

/** The Earn screen. The clip shows every activity; a demo passes one category's, the categories it offers and tap handlers. */
export function Earn({
  t,
  activities = ACTIVITIES,
  selected = 'all',
  enabled,
  onCategory,
  onPick,
}: {
  t: ClipText
  activities?: readonly Activity[]
  selected?: CategoryId
  /** The categories that can be used; the others are dimmed. Without it, none is dimmed. */
  enabled?: CategoryId[]
  onCategory?: (id: CategoryId) => void
  onPick?: (id: ActivityId) => void
}) {
  const chips = useRef<HTMLDivElement>(null)

  // A demo may offer a category that starts off screen, so the row turns to the first one it offers.
  useEffect(() => {
    const row = chips.current!
    const offered = row.querySelectorAll<HTMLElement>('button:not(:disabled)')
    const last = offered[offered.length - 1]
    if (last.offsetLeft + last.offsetWidth > row.clientWidth) row.scrollLeft = offered[0].offsetLeft - 24
  }, [])

  return (
    <div className="app-bg absolute inset-0 animate-in overflow-hidden px-[24px] pt-[63px] duration-[350ms] slide-in-from-right">
      <span className={cn(round, 'size-[44px] border-[#fff]/[.14] bg-[#fff]/[.07]')}>
        <Svg d="M15 5l-7 7 7 7" />
      </span>
      <p className="mx-[4px] mt-[18px] text-[36px] leading-[39px] font-light tracking-[-1.1px]">{t.earnTitle}</p>
      <p className="mx-[4px] mt-[8px] text-[15px] leading-[19px] text-[#f2f7f3]/[.72]">{t.earnSub}</p>
      <div ref={chips} className="-mx-[24px] mt-[20px] flex [scrollbar-width:none] gap-[8px] overflow-x-auto px-[24px]">
        {CATEGORIES.map(([id, count]) => {
          const off = enabled && !enabled.includes(id)
          return (
            <button
              type="button"
              key={id}
              disabled={off}
              aria-pressed={id === selected}
              onClick={() => onCategory?.(id)}
              className={cn(
                'flex h-[44px] shrink-0 items-center gap-[8px] rounded-[22px] px-[16px] text-[14px] disabled:opacity-40',
                id === selected
                  ? 'border-[1.5px] border-[#8dffb8] bg-[#8dffb8]/[.16] font-semibold'
                  : 'border border-[#fff]/[.14] bg-[#fff]/[.07] font-medium',
              )}
            >
              {t.categories[id]}
              <span
                className={cn(
                  'flex h-[20px] min-w-[20px] items-center justify-center rounded-[10px] px-[6px] text-[11px] font-semibold',
                  id === selected ? 'bg-[#8dffb8] text-[#06140c]' : 'bg-[#fff]/[.12] text-[#f2f7f3]/[.78]',
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-[18px] grid grid-cols-3 gap-[10px]">
        {activities.map(([id, art, tint]) => (
          <button
            type="button"
            key={id}
            onClick={() => onPick?.(id)}
            className="flex h-[128px] flex-col items-center justify-between rounded-[24px] border border-[#fff]/[.11] bg-[#fff]/[.06] px-[6px] pt-[12px] pb-[10px]"
          >
            <span className={cn(round, tint, 'size-[60px] border-[#fff]/[.12]')}>
              <img src={icon(art)} alt="" width={38} height={38} />
            </span>
            <span className="flex min-h-[34px] items-center text-center text-[14px] leading-[17px] font-semibold tracking-[-0.1px]">
              {t.activities[id]}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

/** Follows the target in `ms`, easing out: the dial wheel turning to a picked length. */
export function useTween(target: number, ms: number) {
  const [value, setValue] = useState(target)
  const shown = useRef(target)

  useEffect(() => {
    const from = shown.current
    if (from === target) return
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const part = Math.min(1, Math.max(0, (now - start) / ms))
      shown.current = from + (target - from) * (1 - (1 - part) ** 3)
      setValue(shown.current)
      if (part < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, ms])

  return value
}

// The dial: a 700 pt wheel whose top edge shows, 1.2 degrees per minute.
const TICKS = Array.from({ length: 61 }, (_, i) => i)

/** `value` may be between two minutes while the wheel turns. */
function Dial({ value }: { value: number }) {
  return (
    <div className="absolute inset-x-0 top-[403px] h-[220px]">
      <div
        className="absolute top-[40px] left-[-155px] size-[700px] rounded-full border border-[#8dffb8]/[.22] shadow-[0_-8px_34px_rgba(53,208,127,0.22)]"
        style={{ background: 'radial-gradient(circle at 50% 0%, #12221a 0%, #0a140f 30%, #050a07 100%)' }}
      />
      {TICKS.filter((n) => Math.abs(n - value) <= 34).map((n) => {
        const major = n % 30 === 0
        const mid = !major && n % 15 === 0
        const five = !major && !mid && n % 5 === 0
        const near = Math.max(0.18, 1 - Math.abs(n - value) / 45) * (major || mid || five ? 1 : 0.5)
        return (
          <span key={n} className="absolute top-[390px] left-[195px] size-0" style={{ rotate: `${(n - value) * 1.2}deg` }}>
            <span
              className="absolute rounded-full bg-[#f2f7f3]"
              style={{
                width: major ? 3 : mid ? 2 : five ? 5 : 1.5,
                height: major ? 22 : mid ? 14 : 5,
                left: major ? -1.5 : mid ? -1 : five ? -2.5 : -0.75,
                top: -350 + (major ? 14 : mid ? 16 : 20),
                opacity: near,
              }}
            />
            {major && (
              <span className="absolute left-[-30px] w-[60px] text-center text-[12px] font-semibold" style={{ top: -306, opacity: near }}>
                {n}
              </span>
            )}
          </span>
        )
      })}
      <span className="absolute top-0 left-[193px] h-[44px] w-[4px] rounded-full bg-[#8dffb8] shadow-[0_0_12px_rgba(141,255,184,0.6)]" />
      <span className="absolute top-[32px] left-[185px] h-[10px] w-[20px] rounded-t-full bg-[#8dffb8]" />
    </div>
  )
}

function ClipLength({ t, playing }: { t: ClipText; playing: boolean }) {
  const [picked, setPicked] = useState(DEFAULT)

  useEffect(() => {
    if (!playing) return
    const tap = setTimeout(() => setPicked(EARNED), 950)
    return () => clearTimeout(tap)
  }, [playing])

  return (
    <>
      <Length t={t} art="walk" name={t.activities.walk} question={t.howLong} picked={picked} />
      {playing && picked === DEFAULT && <Touch x={87} y={290} after={800} />}
      {playing && <Touch x={195} y={734} after={2000} />}
    </>
  )
}

const LENGTHS = [10, 15, 30, 45, 60]

export function Length({
  t,
  art,
  name,
  question,
  picked,
  max = 90,
  closing,
  onPick,
  onStart,
  onClose,
}: {
  t: ClipText
  art: string
  name: string
  question: string
  picked: number
  /** The most minutes one timer of this activity may have. */
  max?: number
  /** Slides the sheet back down and fades the dimming out. */
  closing?: boolean
  onPick?: (minutes: number) => void
  onStart?: () => void
  onClose?: () => void
}) {
  const wheel = useTween(picked, 380)

  return (
    <>
      <div
        className={cn(
          'absolute inset-0 animate-in bg-[#000]/60 duration-300 fade-in-0',
          closing && 'animate-out fade-out-0 fill-mode-forwards',
        )}
      />
      <div
        className={cn(
          'absolute inset-x-0 top-[65px] bottom-0 animate-in overflow-hidden rounded-t-[32px] border border-[#fff]/[.12] duration-500 slide-in-from-bottom',
          closing && 'animate-out duration-[400ms] fill-mode-forwards slide-out-to-bottom',
        )}
        style={{ background: 'linear-gradient(180deg, #132219 0%, #0e1813 45%)' }}
      >
        <div
          className="absolute -inset-x-[60px] top-[200px] h-[420px]"
          style={{ background: 'radial-gradient(closest-side at 50% 58%, #35d07f6b, #35d07f29 50%, transparent)' }}
        />
        <span className="absolute top-[9px] left-[173px] h-[5px] w-[44px] rounded-full bg-[#fff]/40" />
        <div className="absolute inset-x-[16px] top-[24px] flex h-[44px] items-center justify-center gap-[8px] text-[15px] font-medium">
          <span className={cn(round, 'size-[28px] border-[#8dffb8]/35 bg-[#8dffb8]/[.12]')}>
            <img src={icon(art)} alt="" width={18} height={18} />
          </span>
          {name}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.notNow}
            className={cn(round, 'absolute top-0 right-0 size-[44px] border-[#fff]/[.16] bg-[#fff]/[.08]')}
          >
            <Svg d="M6 6l12 12M18 6L6 18" size={16} width={2.2} />
          </button>
        </div>
        <p className="absolute inset-x-[32px] top-[96px] text-center text-[29px] leading-[34px] font-medium tracking-[-0.6px]">
          {question}
        </p>
        <div className="absolute inset-x-0 top-[200px] flex justify-center">
          <div className="flex gap-[2px] rounded-[24px] border border-[#fff]/10 bg-[#fff]/[.06] p-[4px]">
            {LENGTHS.filter((n) => n <= max).map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => onPick?.(n)}
                aria-pressed={n === picked}
                className={cn(
                  'flex h-[38px] min-w-[52px] items-center justify-center rounded-[19px] border text-[14px]',
                  n === picked
                    ? 'border-[#fff]/[.16] bg-[#f2f7f3]/[.14] font-semibold'
                    : 'border-transparent font-medium text-[#f2f7f3]/60',
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <p className="absolute inset-x-0 top-[300px] text-center leading-[84px]">
          <Duration
            minutes={picked}
            value="text-[80px] font-semibold tracking-[-3.5px] tabular-nums"
            unit="text-[22px] text-[#f2f7f3]/[.78]"
          />
        </p>
        <p className="absolute inset-x-0 top-[382px] text-center text-[14px] text-[#f2f7f3]/60">{fill(t.upTo, { time: duration(max) })}</p>
        <Dial value={wheel} />
        <div className="absolute inset-x-0 top-[572px] flex justify-center">
          <span className="flex h-[44px] items-center gap-[8px] rounded-[22px] border border-[#ffc15e]/30 bg-[#ffc15e]/[.08] px-[18px] text-[14px] whitespace-pre text-[#f2f7f3]/[.82]">
            <img src={icon('coin')} alt="" width={18} height={18} />
            <span>
              {t.youEarn}
              <span className="font-semibold text-[#ffc15e]">{duration(picked)}</span>
              {t.ofAppTime}
            </span>
          </span>
        </div>
        <div className="absolute inset-x-0 top-[640px] flex flex-col items-center">
          <button
            type="button"
            onClick={onStart}
            className={cn(amber, 'flex h-[56px] items-center gap-[10px] rounded-full px-[26px] text-[17px] font-semibold')}
          >
            {t.startTimer}
            <Svg d="M5 12h14M13 6l6 6-6 6" size={18} width={2.2} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="mt-[12px] flex h-[38px] items-center text-[15px] font-medium text-[#f2f7f3]/[.72]"
          >
            {t.notNow}
          </button>
        </div>
      </div>
    </>
  )
}

const R = 128
const CIRC = 2 * Math.PI * R
const SPARKS = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 2 ? 0.17 : 0)
  const from = 120 + (i % 3) * 8
  const by = 175 + (i % 4) * 14 - from
  return {
    left: 195 + Math.cos(angle) * from,
    top: 295 + Math.sin(angle) * from,
    '--dx': `${Math.cos(angle) * by}px`,
    '--dy': `${Math.sin(angle) * by}px`,
    size: i % 3 === 0 ? 8 : 6,
    color: ['#8dffb8', '#b8ff6a', '#ffc15e', '#35d07f'][i % 4],
    delay: (i * 0.37) % 3.2,
  }
})

export function Timer({
  t,
  art = 'walk',
  name = t.activities.walk,
  minutes = EARNED,
  earnedToday = DONE_TODAY + EARNED,
  part,
  done,
  closing,
  onFinish,
}: {
  t: ClipText
  art?: string
  name?: string
  minutes?: number
  earnedToday?: number
  part: number
  done: boolean
  closing: boolean
  onFinish?: () => void
}) {
  const left = Math.ceil((1 - part) * minutes * 60)
  const dash = { strokeDasharray: CIRC, strokeDashoffset: CIRC * (1 - part), strokeLinecap: 'round' as const }
  return (
    <div className={cn('app-bg absolute inset-0', closing && 'animate-out duration-[400ms] fill-mode-forwards slide-out-to-bottom')}>
      <div className="absolute inset-x-0 top-[75px] flex justify-center">
        <span className="flex h-[36px] items-center gap-[8px] rounded-[18px] border border-[#fff]/[.14] bg-[#fff]/[.08] pr-[14px] pl-[6px] text-[13px]">
          <span className={cn(round, 'size-[26px] border-[#8dffb8]/35 bg-[#8dffb8]/[.12]')}>
            <img src={icon(art)} alt="" width={17} height={17} />
          </span>
          {name} · {done ? t.complete : duration(minutes)}
        </span>
      </div>
      <div
        className="absolute top-[95px] left-[-10px] h-[400px] w-[410px]"
        style={{ background: `radial-gradient(closest-side, ${done ? '#35d07f6b' : '#35d07f4d'}, transparent)` }}
      />
      {done &&
        SPARKS.map(({ size, color, delay, ...at }, i) => (
          <span
            key={i}
            className="spark absolute rounded-[2px]"
            style={{
              ...at,
              width: size,
              height: size,
              background: color,
              boxShadow: `0 0 8px ${color}`,
              animationDelay: `${delay / 3}s`,
            }}
          />
        ))}
      <div className="absolute top-[155px] left-[55px] size-[280px]">
        <svg width="280" height="280" viewBox="0 0 280 280">
          <defs>
            <linearGradient id="clip-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#b8ff6a" />
              <stop offset="1" stopColor="#35d07f" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r={R} fill="#ffffff08" stroke="#ffffff1a" strokeWidth="12" />
          <g transform="rotate(-90 140 140)" fill="none">
            <circle cx="140" cy="140" r={R} stroke="#8dffb829" strokeWidth={done ? 26 : 20} {...dash} />
            <circle cx="140" cy="140" r={R} stroke="url(#clip-ring)" strokeWidth="12" {...dash} />
          </g>
        </svg>
        {done ? (
          <img src={icon('check')} alt="" width={132} height={132} className="absolute top-[74px] left-[74px]" />
        ) : (
          <>
            <span className="absolute inset-x-0 top-[94px] text-center text-[64px] leading-[70px] font-light tracking-[-2.5px] tabular-nums">
              {String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}
            </span>
            <span className="absolute inset-x-0 top-[168px] text-center text-[18px] font-medium text-[#f2f7f3]/[.74]">{t.left}</span>
          </>
        )}
      </div>
      {done ? (
        <>
          <p className="absolute inset-x-[24px] top-[463px] animate-in text-center text-[36px] leading-[40px] font-light tracking-[-1.1px] duration-500 fade-in-0 slide-in-from-bottom-4">
            {t.wellDone1}
            <span className="font-semibold text-[#8dffb8]">{t.wellDone2}</span>
          </p>
          <div className="absolute inset-x-0 top-[535px] flex animate-in justify-center duration-500 fade-in-0 slide-in-from-bottom-4">
            <span className="flex h-[52px] items-center gap-[10px] rounded-[26px] border border-[#ffc15e]/45 bg-[#ffc15e]/[.12] px-[22px] text-[16px] whitespace-pre text-[#f2f7f3]/[.86] shadow-[0_0_28px_rgba(255,193,94,0.18)]">
              <img src={icon('coin')} alt="" width={24} height={24} />
              <span>
                <span className="font-bold text-[#ffc15e]">+{duration(minutes)}</span>
                {t.added}
              </span>
            </span>
          </div>
          <p className="absolute inset-x-[24px] top-[599px] text-center text-[14px] text-[#f2f7f3]/[.74]">
            {fill(t.todayTotal, { time: duration(earnedToday) })}
          </p>
          <button
            type="button"
            onClick={onFinish}
            className={cn(
              amber,
              'absolute inset-x-[24px] bottom-[56px] flex h-[56px] items-center justify-center rounded-full text-[17px] font-semibold',
            )}
          >
            {t.finish}
          </button>
        </>
      ) : (
        <>
          <div className="absolute inset-x-0 top-[473px] flex justify-center">
            <span className="flex h-[44px] items-center gap-[8px] rounded-[22px] border border-[#ffc15e]/30 bg-[#ffc15e]/[.08] px-[18px] text-[14px] text-[#f2f7f3]/[.82]">
              <img src={icon('coin')} alt="" width={18} height={18} />
              <span className="font-semibold text-[#ffc15e]">
                {fill(t.earnedOf, { earned: duration(Math.floor(part * minutes)), total: duration(minutes) })}
              </span>
              {t.earned}
            </span>
          </div>
          <p className="absolute inset-x-[32px] bottom-[132px] flex items-center justify-center gap-[8px] text-center text-[14px] text-[#f2f7f3]/[.74]">
            <Svg d="M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3" size={14} width={2} />
            {t.locked}
          </p>
          <div className="absolute inset-x-[24px] bottom-[56px] flex gap-[12px]">
            <span className={cn(round, 'size-[56px] border-[#fff]/20 bg-[#fff]/[.08]')}>
              <Svg d="M8 6v12M16 6v12" size={22} width={3.6} />
            </span>
            <span className={cn(round, 'h-[56px] flex-1 border-[#fff]/20 bg-[#fff]/[.08] text-[17px] font-semibold')}>{t.hold}</span>
          </div>
        </>
      )}
    </div>
  )
}

const reducedMotion = '(prefers-reduced-motion: reduce)'
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotion)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** A looping, sped up picture of earning time in the app. It can be paused, and it starts paused for reduced motion. */
export function AppClip({
  locale,
  captions,
  play,
  pause,
}: {
  locale: Locale
  captions: Record<Scene, string>
  play: string
  pause: string
}) {
  const [step, setStep] = useState(0)
  // The visitor's choice wins; until they make one, it plays unless they asked for less motion.
  const [choice, setChoice] = useState<boolean | null>(null)
  const reduce = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(reducedMotion).matches,
    () => true,
  )
  const playing = choice ?? !reduce
  // It starts when the phone is scrolled into view and stops while it is off screen.
  const [visible, setVisible] = useState(false)
  const running = playing && visible
  const [part, setPart] = useState(0)
  const [scale, setScale] = useState(0.7)
  const frame = useRef<HTMLDivElement>(null)
  const { id, ms } = STEPS[step]
  const t: ClipText = CLIP[locale]
  // Already updated behind the timer, so Today is right the moment it shows. The loop starts over at the old number.
  const ready = id === 'done' || id === 'after' ? BEFORE + EARNED : BEFORE
  const pushed = id === 'earn' || id === 'length'
  useEffect(() => {
    const fit = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / WIDTH))
    fit.observe(frame.current!)
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.4), { threshold: 0.4 })
    watch.observe(frame.current!)
    return () => {
      fit.disconnect()
      watch.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const next = setTimeout(() => {
      setPart(0)
      setStep((s) => (s + 1) % STEPS.length)
    }, ms)
    const startedAt = Date.now()
    const tick = id === 'timer' ? setInterval(() => setPart(Math.min(1, (Date.now() - startedAt) / (ms - 200))), 50) : undefined
    return () => {
      clearTimeout(next)
      clearInterval(tick)
    }
  }, [step, running, id, ms])

  return (
    <figure className="my-12 flex flex-col items-center gap-4 rounded-4xl bg-mint px-4 py-8">
      <div aria-hidden className="relative aspect-[692/1424] w-full max-w-[320px]">
        <div ref={frame} className="absolute top-[1.826%] left-[4.48%] h-[96.35%] w-[91.04%] overflow-hidden rounded-[14%/6.4%] bg-black">
          <div
            inert
            className={cn('app app-bg absolute top-0 left-0 h-[850px] w-[390px] origin-top-left', !visible && 'offscreen')}
            style={{ transform: `scale(${scale})` }}
          >
            <StatusBar />
            {/* Stays mounted under the other screens, so the plant keeps swaying and the loop has no restart. */}
            <div className={cn('absolute inset-0 isolate', pushed && '-translate-x-[30%] transition-[translate] duration-[350ms]')}>
              <Today ready={ready} later={0} />
              <TabBar tab="today" progress={1} />
            </div>
            {pushed && <Earn t={t} />}
            {id === 'length' && <ClipLength t={t} playing={running} />}
            {/* One element from the running timer until it has slid away after Finish. */}
            {(id === 'timer' || id === 'done' || id === 'after') && (
              <Timer t={t} part={id === 'timer' ? part : 1} done={id !== 'timer'} closing={id === 'after'} />
            )}
            {running && id === 'today' && <Touch x={195} y={556} after={800} />}
            {running && id === 'earn' && <Touch x={78} y={336} after={1000} />}
            {running && id === 'done' && <Touch x={195} y={766} after={2100} />}
          </div>
        </div>
        <img src="/img/phone-frame.webp" alt="" width={692} height={1424} className="pointer-events-none relative h-full w-full" />
      </div>
      <figcaption className="flex min-h-12 items-center gap-3">
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={playing ? pause : play}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface"
        >
          {playing ? <PauseIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}
        </button>
        <span className="body-5 text-muted">{captions[id]}</span>
      </figcaption>
    </figure>
  )
}
