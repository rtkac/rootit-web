import { useEffect, useRef, useState } from 'react'

import { cn } from '#/lib/utils'
import { m } from '#/paraglide/messages'
import { Plan, Today } from './screens'
import { StatusBar } from './status-bar'
import { Svg } from './ui'

// Screens are drawn at the design canvas size and scaled to fit the phone.
const WIDTH = 390

const bar = 'border border-[#fff]/[.12] bg-[#0e1813]/70 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-[22px]'

export function Demo() {
  const [tab, setTab] = useState<'today' | 'plan'>('today')
  const [scale, setScale] = useState(0.9)
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = frame.current!
    const fit = new ResizeObserver(() => setScale(el.clientWidth / WIDTH))
    fit.observe(el)
    return () => fit.disconnect()
  }, [])

  // Only Plan and Today open; Insights and Settings are drawn but do nothing.
  const tabs = [
    { id: 'plan', label: m.d_tab_plan(), d: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4' },
    { id: 'today', label: m.d_tab_today(), d: 'M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z' },
    { id: null, label: m.d_tab_insights(), d: 'M5 20V10M12 20V4M19 20v-7' },
  ] as const
  const item = 'flex flex-1 flex-col items-center justify-center gap-[3px] rounded-[26px] text-[#f2f7f3]/70'

  return (
    <div className="flex flex-col items-center">
      {/* iPhone body */}
      <div role="group" aria-label={m.demo_label()} className="relative w-full max-w-[375px] rounded-[60px] bg-[#8a6a70] p-1 shadow-2xl shadow-forest/30">
        <span aria-hidden className="absolute top-32 -left-1 h-12 w-1 rounded-l-full bg-[#8a6a70]" />
        <span aria-hidden className="absolute top-48 -left-1 h-12 w-1 rounded-l-full bg-[#8a6a70]" />
        <span aria-hidden className="absolute top-40 -right-1 h-20 w-1 rounded-r-full bg-[#8a6a70]" />
        <div className="rounded-[56px] bg-black p-2">
          <div ref={frame} className="relative aspect-[390/844] overflow-hidden rounded-[48px]">
            <div className="app app-bg absolute top-0 left-0 h-[844px] w-[390px] origin-top-left" style={{ transform: `scale(${scale})` }}>
              <StatusBar />
              <div key={tab} className="screen-in absolute inset-0">
                {tab === 'today' ? <Today /> : <Plan />}
              </div>

              <div className={cn(bar, 'absolute bottom-[22px] left-[20px] flex h-[62px] w-[276px] rounded-[31px] p-[5px]')}>
                {tabs.map(({ id, label, d }) => {
                  const inside = (
                    <>
                      <Svg d={d} size={22} />
                      <span className="text-[10.5px] leading-[13px] font-semibold">{label}</span>
                    </>
                  )
                  return id ? (
                    <button key={label} type="button" aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)} className={cn(item, 'aria-[current=page]:bg-[#8dffb8]/[.14] aria-[current=page]:text-[#8dffb8]')}>
                      {inside}
                    </button>
                  ) : (
                    <div key={label} className={item}>
                      {inside}
                    </div>
                  )
                })}
              </div>
              <div aria-hidden className={cn(bar, 'absolute bottom-[22px] left-[308px] flex size-[62px] items-center justify-center rounded-full text-[#f2f7f3]/85')}>
                <Svg d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6" size={22} />
              </div>
              <span aria-hidden className="pointer-events-none absolute bottom-[8px] left-[128px] z-30 h-[5px] w-[134px] rounded-full bg-[#fff]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
