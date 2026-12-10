import { CaretLeftIcon } from '@phosphor-icons/react'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'

// The demo keeps the app's own look (glows, amber gradient), which the website around it does not use.
export function Primary({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'button-md w-full shrink-0 rounded-full bg-linear-to-br from-amber to-coral px-3 py-3 text-ink shadow-[0_8px_24px_rgba(255,160,90,0.3)] transition-[transform,opacity] hover:opacity-90 active:scale-[0.98] disabled:opacity-40 disabled:shadow-none',
        className,
      )}
      {...props}
    />
  )
}

export function Glass({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'button-md w-full shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-3 transition-[transform,background-color] hover:bg-white/10 active:scale-[0.98]',
        className,
      )}
      {...props}
    />
  )
}

export function Back({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={m.d_back()}
      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-[transform,background-color] hover:bg-white/10 active:scale-[0.98]"
    >
      <CaretLeftIcon aria-hidden />
    </button>
  )
}

export function Minutes({ value, options, onChange }: { value: number; options: number[]; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1 rounded-full border border-white/10 bg-white/5 p-1">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className="button-sm flex-1 rounded-full py-2 text-muted transition-colors hover:text-foreground aria-pressed:bg-white/15 aria-pressed:text-foreground"
        >
          {o} {m.d_min()}
        </button>
      ))}
    </div>
  )
}

export function Big({ value, unit }: { value: number; unit: string }) {
  return (
    <p className="flex items-baseline justify-center gap-1 tabular-nums">
      <span className="heading-1">{value}</span>
      <span className="title-2 text-muted">{unit}</span>
    </p>
  )
}
