import { useEffect, useState } from 'react'

/** The iPhone status bar as the simulator draws it: real time, Dynamic Island, cellular, Wi-Fi, battery. */
export function StatusBar() {
  const [time, setTime] = useState('9:41')

  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).formatToParts(new Date())
      // iOS shows no AM or PM in the status bar.
      setTime(parts.filter((p) => p.type !== 'dayPeriod').map((p) => p.value).join('').trim())
    }
    tick()
    const id = setInterval(tick, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div aria-hidden className="ios-bar pointer-events-none absolute inset-x-0 top-0 z-30 h-[54px] text-[#fff]">
      <span className="absolute top-[18px] left-[30px] w-[96px] text-center text-[17px] leading-[22px] font-semibold tracking-[-0.4px] tabular-nums">{time}</span>
      <span className="absolute top-[11px] left-1/2 h-[36px] w-[108px] -translate-x-1/2 rounded-full bg-[#000]" />
      <span className="absolute top-[22px] right-[30px] flex items-center gap-[7px]">
        <svg width="20" height="12" viewBox="0 0 20 12" fill="currentColor" className="opacity-40">
          {[2, 7.3, 12.6, 18].map((x) => (
            <circle key={x} cx={x} cy="9.5" r="1.8" />
          ))}
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <path d="M0.01 3.51A12 12 0 0 1 16.99 3.51L15.08 5.42A9.3 9.3 0 0 0 1.92 5.42ZM2.98 6.48A7.8 7.8 0 0 1 14.02 6.48L12.11 8.39A5.1 5.1 0 0 0 4.89 8.39ZM8.5 12L5.95 9.45A3.6 3.6 0 0 1 11.05 9.45Z" />
        </svg>
        <svg width="28" height="13" viewBox="0 0 28 13" fill="currentColor">
          <rect x="0.5" y="0.5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="21" height="9" rx="2.5" />
          <path d="M26 4.5v4c.9-.3 1.5-1.1 1.5-2s-.6-1.7-1.5-2Z" opacity="0.45" />
        </svg>
      </span>
    </div>
  )
}
