import { useSyncExternalStore } from 'react'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import { LATER, PLANT_STAGE, READY, SPENT, TODAY, TOMORROW, icon, type Entry } from './data'
import { Plant, type PlantStage } from './plant'
import { Button, CapCard, DayBar, Duration, Svg, duration, glass, muted } from './ui'

// Pictures of the app's Today and Plan screens (rootit: app/(tabs)/today.tsx and plan.tsx). Their buttons are drawn, not clickable.
const scroll = 'phone-scroll absolute inset-0 px-[24px] pt-[62px] pb-[130px]'
const ACCENT = 'text-[#8dffb8]'

// The pages are prerendered at build time, so the visitor's time is read only after hydration.
const subscribe = () => () => {}
function useNow<T>(read: (now: Date) => T, prerendered: T) {
  return useSyncExternalStore(
    subscribe,
    () => read(new Date()),
    () => prerendered,
  )
}

// As the app: morning until noon, afternoon until six.
function useGreeting() {
  const hour = useNow((now) => now.getHours(), 9)
  return hour < 12 ? m.d_morning() : hour < 18 ? m.d_afternoon() : m.d_greeting()
}

function useTomorrowDate() {
  return useNow((day) => {
    day.setDate(day.getDate() + 1)
    return new Intl.DateTimeFormat(getLocale(), { weekday: 'short', month: 'short', day: 'numeric' }).format(day)
  }, '')
}

// The sample times on a 24 hour clock, written as iOS does in the screenshots: 08:00 in English and Russian, 8:00 in
// Czech. Browsers would write the Russian hour without its zero, so the hour style is set per language.
const clock = (time: string) => {
  const [h, min] = time.split(':').map(Number)
  const locale = getLocale()
  return new Intl.DateTimeFormat(locale, { hour: locale === 'cs' ? 'numeric' : '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(
    new Date(2026, 0, 1, h, min),
  )
}

function Row({ entry, children }: { entry: Entry; children: React.ReactNode }) {
  const { id, name, time, minutes, done } = entry
  return (
    <li
      className={cn(
        'flex min-h-[68px] items-center gap-[12px] rounded-[22px] border py-[10px] pr-[12px] pl-[14px]',
        done ? 'border-[#fff]/[.07] bg-[#fff]/[.03]' : glass,
      )}
    >
      <span className="relative size-[48px] shrink-0">
        <img src={icon(id)} alt="" width={48} height={48} className={cn(done && 'opacity-[.62]')} />
        {done && (
          <span className="absolute -right-[4px] -bottom-[2px] flex size-[20px] items-center justify-center rounded-full border-2 border-[#0e1813] bg-[#8dffb8] text-[#06140c]">
            <Svg d="M5 12.5l4.5 4.5L19 7.5" size={11} width={3.2} />
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn('block truncate text-[16px] font-semibold', done && 'text-[#f2f7f3]/60')}>{name()}</span>
        <span className={cn('mt-[2px] block truncate text-[13px]', done ? 'text-[#f2f7f3]/45' : muted)}>
          {done ? m.d_done_row({ time: clock(time), minutes: duration(minutes) }) : `${clock(time)} · ${duration(minutes)}`}
        </span>
      </span>
      {children}
    </li>
  )
}

const AddPlan = () => (
  <Button
    className={cn(
      'mt-[10px] flex h-[52px] items-center justify-center gap-[8px] rounded-[22px] border border-dashed border-[#fff]/[.28] bg-[#fff]/[.04] text-[15px] font-semibold',
      ACCENT,
    )}
  >
    <Svg d="M12 5v14M5 12h14" size={16} width={2.2} />
    {m.d_add_plan()}
  </Button>
)

const Section = ({ title, summary }: { title: string; summary: string }) => (
  <p className="mx-[4px] mt-[26px] mb-[10px] flex items-baseline justify-between gap-2">
    <span className="text-[12px] font-bold tracking-[2.4px] text-[#f2f7f3]/60 uppercase">{title}</span>
    <span className={cn('text-[12px]', muted)}>{summary}</span>
  </p>
)

export function Today({ ready = READY, later = LATER, stage = PLANT_STAGE }: { ready?: number; later?: number; stage?: PlantStage }) {
  const greeting = useGreeting()
  const done = TODAY.filter((e) => e.done).length
  return (
    <div className={scroll}>
      <div className="flex items-center justify-between gap-2">
        <div>
          {/* The name in the hero screenshots */}
          <p className={cn('text-[14px]', muted)}>{greeting}, Buddy</p>
          <p className="text-[22px] font-medium tracking-[-0.3px]">{m.d_growing()}</p>
        </div>
        {/* The plant shop: a flower pot with a sprout */}
        <Button
          className={cn(
            'flex size-[44px] shrink-0 items-center justify-center rounded-full border border-[#fff]/[.14] bg-[#fff]/[.07]',
            ACCENT,
          )}
        >
          <Svg d="M5 11h14v3H5zM7 14l1 7h8l1-7M12 11V7M12 7c0-2.5 2-4 4.5-4 0 2.5-2 4-4.5 4zM12 8.5c0-2-1.7-3.3-4-3.3 0 2 1.7 3.3 4 3.3z" />
        </Button>
      </div>
      <div className="mt-[16px]">
        <Plant stage={stage} />
      </div>
      <div className="mt-[16px] text-center">
        <p className={cn('text-[13px]', muted)}>{m.d_available()}</p>
        <p className="mt-[6px]">
          <Duration
            minutes={ready}
            value="text-[56px] leading-[60px] font-semibold tracking-[-2px] tabular-nums"
            unit={cn('text-[22px] font-normal', muted)}
          />
        </p>
        <p className={cn('mt-[4px] text-[14px]', ACCENT)}>{later > 0 ? m.d_later({ time: duration(later) }) : '\u00a0'}</p>
      </div>
      <div className="mt-[16px]">
        <DayBar
          parts={[
            {
              minutes: SPENT,
              label: m.d_used({ time: duration(SPENT) }),
              fill: 'bg-linear-to-r from-[#ffc15e] to-[#ff8a5b]',
              dot: 'bg-[#ff9d5c]',
            },
            {
              minutes: ready,
              label: m.d_ready({ time: duration(ready) }),
              fill: 'bg-linear-to-r from-[#35d07f] to-[#b8ff6a]',
              dot: 'bg-[#b8ff6a]',
            },
          ]}
        />
      </div>
      <Button className="mt-[18px] flex h-[56px] items-center justify-center rounded-full bg-linear-135 from-[#ffc15e] to-[#ff8a5b] text-[17px] font-semibold text-[#1b1006] shadow-[0_10px_32px_rgba(255,150,80,0.32)]">
        {m.d_earn()}
      </Button>
      <Button className="mt-[10px] flex h-[44px] items-center justify-center rounded-[22px] border border-[#fff]/20 bg-[#fff]/[.08] text-[15px] font-medium">
        {m.d_spend()}
      </Button>
      <Section title={m.d_today()} summary={m.d_summary({ done, planned: TODAY.length - done })} />
      <ul className="flex flex-col gap-[10px]">
        {TODAY.map((e) => (
          <Row key={e.id} entry={e}>
            {e.done ? (
              <span className="shrink-0 rounded-[14px] border border-[#ffc15e]/30 bg-[#ffc15e]/10 px-[10px] py-[5px] text-[13px] font-bold text-[#ffc15e]/[.78]">
                +{duration(e.minutes)}
              </span>
            ) : (
              <span className="flex h-[36px] shrink-0 items-center rounded-[18px] border border-[#8dffb8] bg-[#8dffb8]/[.16] px-[16px] text-[13px] font-semibold">
                {m.d_start()}
              </span>
            )}
          </Row>
        ))}
      </ul>
      <AddPlan />
    </div>
  )
}

export function Plan() {
  const tomorrow = useTomorrowDate()
  const total = TOMORROW.reduce((sum, e) => sum + e.minutes, 0)
  return (
    <div className={scroll}>
      <h2 className="mx-[4px] text-[36px] leading-[39px] font-light tracking-[-1.1px]">{m.d_plan_title()}</h2>
      <p className="mx-[4px] mt-[8px] text-[15px] leading-[21px] text-[#f2f7f3]/[.72]">{m.d_plan_sub()}</p>
      <div className="mt-[18px]">
        <CapCard label={m.d_planned()} minutes={total} />
      </div>
      <Section title={m.d_tomorrow()} summary={[tomorrow, m.d_activities({ n: TOMORROW.length })].filter(Boolean).join(' · ')} />
      <ul className="flex flex-col gap-[10px]">
        {TOMORROW.map((e) => (
          <Row key={e.id} entry={e}>
            <span
              aria-hidden
              className="flex size-[40px] shrink-0 items-center justify-center rounded-full border border-[#fff]/[.14] bg-[#fff]/[.07]"
            >
              <Svg d="M4 20h4L18.5 9.5a2.12 2.12 0 0 0-3-3L5 17v3zM13.5 6.5l3 3" size={17} width={1.9} />
            </span>
          </Row>
        ))}
      </ul>
      <AddPlan />
    </div>
  )
}
