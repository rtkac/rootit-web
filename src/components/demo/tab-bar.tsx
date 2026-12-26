import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { Svg } from './ui'

// The app's glass surface (components/app/glass.tsx), in the warm grey it shows over the screen's ember glow. Dense
// enough that the rows scrolling under it stay faint where a browser draws no blur.
const bar = 'border border-[#fff]/[.16] bg-[#3a302a]/85 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-[22px]'

/** A picture of the app's floating tab bar on Today, with its filter button and the home indicator. */
export function TabBar() {
  const tabs = [
    { label: m.d_tab_plan(), d: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4' },
    {
      label: m.d_tab_today(),
      d: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
      on: true,
    },
    { label: m.d_tab_insights(), d: 'M5 20V10M12 20V4M19 20v-7' },
  ]

  return (
    <>
      <div className={cn(bar, 'absolute bottom-[22px] left-[20px] flex h-[62px] w-[276px] rounded-[31px] p-[5px]')}>
        {tabs.map(({ label, d, on }) => (
          <div
            key={label}
            className={cn(
              'flex flex-1 flex-col items-center justify-center gap-[3px] rounded-[25px]',
              on ? 'bg-[#fff]/[.13] text-[#8dffb8]' : 'text-[#f2f7f3]/70',
            )}
          >
            <Svg d={d} size={22} />
            <span className="text-[10.5px] leading-[13px] font-semibold">{label}</span>
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className={cn(
          bar,
          'absolute bottom-[22px] left-[308px] flex size-[62px] items-center justify-center rounded-full text-[#f2f7f3]/85',
        )}
      >
        <Svg d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6" size={22} />
      </div>
      <span aria-hidden className="pointer-events-none absolute bottom-[8px] left-[128px] z-30 h-[5px] w-[134px] rounded-full bg-[#fff]" />
    </>
  )
}
