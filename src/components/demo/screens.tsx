import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'
import { TODAY, TOMORROW, icon, type Entry } from './data'
import { Plant } from './plant'
import { Button, Meter, Svg, glass, muted } from './ui'

// Pictures of the app's screens. Their buttons are drawn, not clickable.
const scroll = 'phone-scroll absolute inset-0 px-[24px] pt-[58px] pb-[130px]'
const SPENT = 30
const LIMIT = 120

function greeting() {
  const hour = new Date().getHours()
  return hour >= 5 && hour < 12 ? m.d_morning() : hour >= 12 && hour < 18 ? m.d_afternoon() : m.d_greeting()
}

function tomorrowDate() {
  const day = new Date()
  day.setDate(day.getDate() + 1)
  return new Intl.DateTimeFormat(getLocale(), { weekday: 'short', month: 'short', day: 'numeric' }).format(day)
}

// 24 hour sample times shown the way the visitor's language writes them (8:00 AM, 8:00).
const clock = (time: string) => {
  const [h, min] = time.split(':').map(Number)
  return new Intl.DateTimeFormat(getLocale(), { hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 0, 1, h, min))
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
        <img src={icon(id)} alt="" width={48} height={48} className={cn(done && 'opacity-50')} />
        {done && (
          <span className="absolute -right-[4px] -bottom-[2px] flex size-[20px] items-center justify-center rounded-full border-2 border-[#0e1813] bg-[#8dffb8] text-[#06140c]">
            <Svg d="M5 12.5l4.5 4.5L19 7.5" size={11} width={3.2} />
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn('block text-[16px] font-semibold', done && 'text-[#f2f7f3]/60')}>{name()}</span>
        <span className={cn('mt-[2px] block text-[13px]', done ? 'text-[#f2f7f3]/45' : muted)}>
          {done ? m.d_done_row({ minutes }) : `${clock(time)} · ${minutes} ${m.d_min()}`}
        </span>
      </span>
      {children}
    </li>
  )
}

const AddPlan = () => (
  <Button className="mt-[10px] flex h-[52px] items-center justify-center gap-[8px] rounded-[22px] border border-dashed border-[#fff]/30 bg-[#fff]/[.04] text-[15px] font-semibold text-[#8dffb8]">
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

export function Today() {
  const done = TODAY.filter((e) => e.done).length
  return (
    <div className={scroll}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className={cn('text-[14px]', muted)}>{greeting()}, Alex</p>
          <p className="text-[22px] font-medium tracking-[-0.3px]">{m.d_growing()}</p>
        </div>
        <Button className="flex size-[44px] shrink-0 items-center justify-center rounded-full border border-[#fff]/[.14] bg-[#fff]/[.07]">
          <Svg d="M5 8h14l-1 12H6L5 8zM9 8V6.5a3 3 0 0 1 6 0V8" />
        </Button>
      </div>
      <div className="mt-[16px]">
        <Plant stage={4} />
      </div>
      <div className="mt-[16px] text-center">
        <p className={cn('text-[13px]', muted)}>{m.d_available()}</p>
        <p className="mt-[6px] text-[56px] leading-[1.05] font-semibold tracking-[-2px] tabular-nums">
          47<span className={cn('text-[22px] font-normal tracking-normal', muted)}> {m.d_min()}</span>
        </p>
      </div>
      <Button className="mt-[22px] flex h-[56px] items-center justify-center rounded-full bg-linear-135 from-[#ffc15e] to-[#ff8a5b] text-[17px] font-semibold text-[#1b1006] shadow-[0_10px_32px_rgba(255,150,80,0.32)]">
        {m.d_earn()}
      </Button>
      <Button className="mt-[10px] flex h-[44px] items-center justify-center rounded-[22px] border border-[#fff]/20 bg-[#fff]/[.08] text-[15px] font-medium">
        {m.d_spend()}
      </Button>
      <div className="mt-[18px]">
        <Meter label={m.d_spent_today()} share={SPENT / LIMIT}>
          {m.d_spent_of_limit({ value: SPENT })}
        </Meter>
      </div>
      <Section title={m.d_today()} summary={m.d_summary({ done, planned: TODAY.length - done })} />
      <ul className="flex flex-col gap-[10px]">
        {TODAY.map((e) => (
          <Row key={e.id} entry={e}>
            {e.done ? (
              <span className="rounded-[14px] border border-[#ffc15e]/30 bg-[#ffc15e]/10 px-[10px] py-[5px] text-[13px] font-bold text-[#ffc15e]/80">
                +{e.minutes} {m.d_min()}
              </span>
            ) : (
              <span className="flex h-[36px] items-center rounded-[18px] border border-[#8dffb8] bg-[#8dffb8]/[.16] px-[16px] text-[13px] font-semibold">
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
  const total = TOMORROW.reduce((sum, e) => sum + e.minutes, 0)
  const date = tomorrowDate()
  return (
    <div className={scroll}>
      <h2 className="mx-[4px] text-[36px] leading-[1.08] font-light tracking-[-1.1px]">{m.d_plan_title()}</h2>
      <p className="mx-[4px] mt-[8px] text-[15px] text-[#f2f7f3]/70">{m.d_plan_sub()}</p>
      <div className="mt-[18px]">
        <Meter label={m.d_planned()} share={total / LIMIT}>
          {m.d_hours_minutes({ h: Math.floor(total / 60), min: total % 60 })}{' '}
          <span className={cn('font-normal', muted)}>{m.d_of_limit()}</span>
        </Meter>
      </div>
      <Section title={m.d_tomorrow()} summary={`${date} · ${m.d_activities({ n: TOMORROW.length })}`} />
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
