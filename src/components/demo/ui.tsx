import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

export const glass = 'border border-[#fff]/[.11] bg-[#fff]/[.06]'
export const muted = 'text-[#f2f7f3]/70'

export const Svg = ({ d, size = 20, width = 1.8 }: { d: string; size?: number; width?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
)

/** Looks like an app button; it is only a picture of one. */
export const Button = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <div className={className}>{children}</div>
)

/** A length of time as the app writes it: "45 min", "2 h", "1 h 35 min"; never decimal hours or "95 min". */
function durationParts(minutes: number): [number, string][] {
  const h = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (h === 0) return [[rest, m.d_min()]]
  return rest === 0
    ? [[h, m.d_h()]]
    : [
        [h, m.d_h()],
        [rest, m.d_min()],
      ]
}

export const duration = (minutes: number) => durationParts(minutes).flat().join(' ')

/** The same length with big numbers and small units, as the app's Duration. */
export function Duration({ minutes, value, unit }: { minutes: number; value: string; unit: string }) {
  return (
    <span className="whitespace-nowrap">
      {durationParts(minutes).map(([n, u], i) => (
        <span key={u}>
          {i > 0 && ' '}
          <span className={value}>{n}</span>
          <span className={unit}> {u}</span>
        </span>
      ))}
    </span>
  )
}

export type DayPart = { minutes: number; label: string; fill: string; dot: string }

/** Today up to the daily limit as one bar, with a label under each part, as the app's DayBar. */
export function DayBar({ parts }: { parts: DayPart[] }) {
  const shown = parts.filter((p) => p.minutes > 0)
  return (
    <div>
      <div className="flex h-[14px] gap-[3px] overflow-hidden rounded-[7px]">
        {shown.map((p) => (
          <div key={p.label} className={p.fill} style={{ flexGrow: p.minutes, flexBasis: 0 }} />
        ))}
      </div>
      <div className="mt-[8px] flex justify-between gap-[8px]">
        {shown.map((p) => (
          <span key={p.label} className="flex min-w-0 items-center gap-[5px]">
            <span className={cn('size-[8px] shrink-0 rounded-full', p.dot)} />
            <span className={cn('truncate text-[13px]', muted)}>{p.label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** A day's total, as the app's CapCard: a label and the time, with no bar. */
export function CapCard({ label, minutes }: { label: string; minutes: number }) {
  return (
    <div className={cn(glass, 'flex items-baseline justify-between gap-2 rounded-[22px] px-[16px] py-[12px] text-[13px]')}>
      <span className={muted}>{label}</span>
      <span className="font-semibold tabular-nums">{duration(minutes)}</span>
    </div>
  )
}
