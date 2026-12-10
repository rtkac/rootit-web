import { ChatCircleIcon, GameControllerIcon, ImagesIcon, LockSimpleIcon, PlayIcon } from '@phosphor-icons/react'
import { useState } from 'react'

import { m } from '#/paraglide/messages'
import { Plant, type PlantStage } from './plant'
import { Back, Big, Glass, Minutes, Primary } from './ui'
import { useCountdown } from './use-countdown'

export const ACTIVITIES = {
  walk: m.d_walk,
  reading: m.d_reading,
  breathe: m.d_breathe,
  focus: m.d_focus,
}
export type ActivityId = keyof typeof ACTIVITIES

const OPTIONS = [5, 10, 15]
const EARN_CAP = 120

export function Today({ balance, earned, stage, onEarn, onSpend }: { balance: number; earned: number; stage: PlantStage; onEarn: () => void; onSpend: () => void }) {
  return (
    <>
      <div>
        <p className="body-6 text-muted">{m.d_greeting()}</p>
        <p className="heading-6">{m.d_growing()}</p>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <Plant stage={stage} />
      </div>
      <div className="text-center">
        <p className="body-6 text-muted">{m.d_available()}</p>
        <Big value={balance} unit={m.d_min()} />
      </div>
      <div className="flex flex-col gap-2">
        <Primary onClick={onEarn}>{m.d_earn()}</Primary>
        <Glass onClick={onSpend}>{m.d_spend()}</Glass>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
        <div className="caption-5 flex justify-between text-muted">
          <span>{m.d_earned_today()}</span>
          <span>{m.d_of({ value: earned, total: EARN_CAP })}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full origin-left rounded-full bg-linear-to-r from-leaf to-lime transition-transform duration-700"
            style={{ transform: `scaleX(${Math.min(1, earned / EARN_CAP)})` }}
          />
        </div>
      </div>
    </>
  )
}

export function Pick({ onBack, onPick }: { onBack: () => void; onPick: (id: ActivityId) => void }) {
  return (
    <>
      <Back onClick={onBack} />
      <div>
        <p className="heading-4">{m.d_earn_title()}</p>
        <p className="body-6 mt-1 text-muted">{m.d_earn_sub()}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {(Object.keys(ACTIVITIES) as ActivityId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => onPick(id)}
            className="flex flex-col items-start gap-6 rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition-[transform,background-color] hover:bg-white/10 active:scale-[0.98]"
          >
            <img src={`/img/icons/${id}.svg`} alt="" width={48} height={48} />
            <span className="button-md">{ACTIVITIES[id]()}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export function Length({ activity, onBack, onStart }: { activity: ActivityId; onBack: () => void; onStart: (minutes: number) => void }) {
  const [minutes, setMinutes] = useState(5)
  return (
    <>
      <Back onClick={onBack} />
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <img src={`/img/icons/${activity}.svg`} alt="" width={96} height={96} />
        <div>
          <p className="heading-5">{ACTIVITIES[activity]()}</p>
          <p className="body-6 text-muted">{m.d_how_long()}</p>
        </div>
        <Big value={minutes} unit={m.d_min()} />
        <p className="body-6 text-muted">{m.d_you_earn({ n: minutes })}</p>
      </div>
      <Minutes value={minutes} options={OPTIONS} onChange={setMinutes} />
      <Primary onClick={() => onStart(minutes)}>{m.d_start()}</Primary>
    </>
  )
}

function Ring({ progress, children }: { progress: number; children: React.ReactNode }) {
  return (
    <div className="relative size-56">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r="46" fill="none" strokeWidth="4" className="stroke-white/10" />
        <circle cx="50" cy="50" r="46" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-lime" pathLength="1" strokeDasharray={`${progress} 1`} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">{children}</div>
    </div>
  )
}

export function Timer({ activity, minutes, onEnd }: { activity: ActivityId; minutes: number; onEnd: (earned: number) => void }) {
  // One real second stands for one minute.
  const left = useCountdown(minutes, () => onEnd(minutes))
  const done = minutes - left
  const hint = {
    walk: m.d_steps({ n: Math.round(done * 104) }),
    reading: m.d_pages({ n: 12 + Math.floor(done / 2) }),
    breathe: m.d_breathe_hint(),
    focus: m.d_focus_hint(),
  }[activity]
  return (
    <>
      <p className="heading-5 text-center">{ACTIVITIES[activity]()}</p>
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <Ring progress={done / minutes}>
          {activity === 'breathe' && <span aria-hidden className="breathe absolute size-40 rounded-full bg-leaf/20" />}
          <img src={`/img/icons/${activity}.svg`} alt="" width={64} height={64} className="relative" />
          <span className="relative">
            <Big value={Math.ceil(left)} unit={m.d_min()} />
          </span>
          <span className="caption-5 relative text-muted">{m.d_left()}</span>
        </Ring>
        <p className="title-3 text-center text-mint tabular-nums">{hint}</p>
      </div>
      <Glass onClick={() => onEnd(Math.floor(done))}>{m.d_finish()}</Glass>
    </>
  )
}

export function Done({ added, grew, stage, onClose }: { added: number; grew: boolean; stage: PlantStage; onClose: () => void }) {
  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <Plant stage={stage} />
        <p className="heading-4">{m.d_done1()}</p>
        <p className="title-3 text-mint">{m.d_added({ n: added })}</p>
        {grew && <p className="body-6 text-muted">{m.d_grew()}</p>}
      </div>
      <Primary onClick={onClose}>{m.d_done()}</Primary>
    </>
  )
}

export function Spend({ balance, onBack, onEarn, onUnlock }: { balance: number; onBack: () => void; onEarn: () => void; onUnlock: (minutes: number) => void }) {
  const [choice, setChoice] = useState(5)
  const minutes = Math.min(choice, balance)
  return (
    <>
      <Back onClick={onBack} />
      <p className="heading-4">{m.d_spend_title()}</p>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <Big value={minutes} unit={m.d_min()} />
        <p className="body-6 text-muted">{balance > 0 ? `${m.d_available()}: ${balance} ${m.d_min()}` : m.d_empty()}</p>
      </div>
      {balance > 0 ? (
        <>
          <Minutes value={choice} options={OPTIONS} onChange={setChoice} />
          <Primary onClick={() => onUnlock(minutes)}>{m.d_unlock({ n: minutes })}</Primary>
        </>
      ) : (
        <Primary onClick={onEarn}>{m.d_earn()}</Primary>
      )}
    </>
  )
}

export const APPS = [
  { id: 'feed', name: m.d_app_feed, Icon: ImagesIcon, color: 'bg-[#a98bff]' },
  { id: 'videos', name: m.d_app_videos, Icon: PlayIcon, color: 'bg-coral' },
  { id: 'chat', name: m.d_app_chat, Icon: ChatCircleIcon, color: 'bg-[#6ab7ff]' },
  { id: 'games', name: m.d_app_games, Icon: GameControllerIcon, color: 'bg-amber' },
]
export type AppId = string

export function Unlocked({ minutes, onEnd }: { minutes: number; onEnd: (unused: number, app: AppId) => void }) {
  const [app, setApp] = useState<AppId | null>(null)
  const left = useCountdown(minutes, () => onEnd(0, app ?? 'videos'))
  const open = APPS.find((a) => a.id === app)
  return (
    <>
      <p className="caption-3 self-center rounded-full border border-mint/40 bg-mint/10 px-3 py-2 text-mint tabular-nums">
        {Math.ceil(left)} {m.d_min()} {m.d_left()}
      </p>
      {open ? (
        <>
          <div className="flex items-center gap-3">
            <Back onClick={() => setApp(null)} />
            <p className="heading-6">{open.name()}</p>
          </div>
          <div tabIndex={0} aria-label={open.name()} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto rounded-2xl">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} aria-hidden className="shrink-0 rounded-2xl bg-white/5 p-3">
                <div className={`flex h-32 items-center justify-center rounded-lg opacity-60 ${APPS[i % 4]!.color}`}>
                  <open.Icon weight="fill" className="size-8 text-ink" />
                </div>
                <div className="mt-3 h-2 w-3/4 rounded-full bg-white/20" />
                <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col justify-center gap-6 text-center">
          <div>
            <p className="heading-5">{m.d_all_open()}</p>
            <p className="body-6 mt-1 text-muted">{m.d_tap_app()}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {APPS.map(({ id, name, Icon, color }) => (
              <button key={id} type="button" onClick={() => setApp(id)} className="flex flex-col items-center gap-2 rounded-2xl py-2 transition-transform hover:scale-105 active:scale-[0.98]">
                <span className={`flex size-16 items-center justify-center rounded-2xl ${color}`}>
                  <Icon aria-hidden weight="fill" className="size-8 text-ink" />
                </span>
                <span className="body-5">{name()}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <Glass onClick={() => onEnd(Math.floor(left), app ?? 'videos')}>{m.d_lock_now()}</Glass>
    </>
  )
}

export function Shield({ app, onOpen }: { app: AppId; onOpen: () => void }) {
  const name = (APPS.find((a) => a.id === app) ?? APPS[1]!).name()
  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-mint/10 text-mint">
          <LockSimpleIcon aria-hidden weight="fill" className="size-8" />
        </span>
        <p className="heading-5">{m.d_resting({ app: name })}</p>
        <p className="body-6 text-muted">{m.d_resting_body()}</p>
      </div>
      <Primary onClick={onOpen}>{m.d_open_rootit()}</Primary>
    </>
  )
}
