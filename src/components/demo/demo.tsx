import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'

import { m } from '#/paraglide/messages'
import type { PlantStage } from './plant'
import { Done, Length, Pick, Shield, Spend, Timer, Today, Unlocked, type ActivityId, type AppId } from './screens'

type View =
  | { name: 'today' }
  | { name: 'pick' }
  | { name: 'length'; activity: ActivityId }
  | { name: 'timer'; activity: ActivityId; minutes: number }
  | { name: 'done'; added: number; grew: boolean }
  | { name: 'spend' }
  | { name: 'unlocked'; minutes: number }
  | { name: 'shield'; app: AppId }

// Starts with a few minutes in the bank, so Spend can be tried straight away.
const START = { balance: 10, earned: 0 }
const stageFor = (earned: number): PlantStage => (earned >= 20 ? 5 : earned >= 5 ? 4 : 3)

export function Demo() {
  const [wallet, setWallet] = useState(START)
  const [view, setView] = useState<View>({ name: 'today' })
  const screen = useRef<HTMLDivElement>(null)
  const touched = useRef(false)

  // Keeps keyboard and screen reader users inside the phone when the screen changes.
  useEffect(() => {
    if (touched.current) screen.current?.focus({ preventScroll: true })
  }, [view])

  const go = (next: View) => {
    touched.current = true
    setView(next)
  }
  const today = () => go({ name: 'today' })
  const stage = stageFor(wallet.earned)

  const finish = (added: number) => {
    if (added <= 0) return today()
    const grew = stageFor(wallet.earned + added) !== stage
    setWallet((w) => ({ balance: w.balance + added, earned: w.earned + added }))
    go({ name: 'done', added, grew })
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div role="group" aria-label={m.demo_label()} className="w-full max-w-80 rounded-4xl border border-line bg-surface p-2">
        <div className="relative h-[660px] overflow-hidden rounded-3xl bg-[#050a07] bg-[radial-gradient(90%_45%_at_50%_0%,#14603c_0%,transparent_100%)]">
          <div aria-hidden className="absolute top-2 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div key={view.name} ref={screen} tabIndex={-1} className="screen-in flex h-full flex-col gap-3 px-4 pt-12 pb-4 outline-none">
            {view.name === 'today' && <Today {...wallet} stage={stage} onEarn={() => go({ name: 'pick' })} onSpend={() => go({ name: 'spend' })} />}
            {view.name === 'pick' && <Pick onBack={today} onPick={(activity) => go({ name: 'length', activity })} />}
            {view.name === 'length' && (
              <Length activity={view.activity} onBack={() => go({ name: 'pick' })} onStart={(minutes) => go({ name: 'timer', activity: view.activity, minutes })} />
            )}
            {view.name === 'timer' && <Timer activity={view.activity} minutes={view.minutes} onEnd={finish} />}
            {view.name === 'done' && <Done added={view.added} grew={view.grew} stage={stage} onClose={today} />}
            {view.name === 'spend' && (
              <Spend
                balance={wallet.balance}
                onBack={today}
                onEarn={() => go({ name: 'pick' })}
                onUnlock={(minutes) => {
                  setWallet((w) => ({ ...w, balance: w.balance - minutes }))
                  go({ name: 'unlocked', minutes })
                }}
              />
            )}
            {view.name === 'unlocked' && (
              <Unlocked
                minutes={view.minutes}
                onEnd={(unused, app) => {
                  setWallet((w) => ({ ...w, balance: w.balance + unused }))
                  go({ name: 'shield', app })
                }}
              />
            )}
            {view.name === 'shield' && <Shield app={view.app} onOpen={today} />}
          </div>
        </div>
      </div>
      <p className="caption-5 max-w-80 text-center text-muted">{m.demo_note()}</p>
      <button
        type="button"
        onClick={() => {
          setWallet(START)
          setView({ name: 'today' })
        }}
        className="button-sm flex items-center gap-2 rounded-full px-3 py-2 text-muted transition-colors hover:bg-raised hover:text-foreground active:scale-[0.98]"
      >
        <ArrowCounterClockwiseIcon aria-hidden />
        {m.demo_reset()}
      </button>
    </div>
  )
}
