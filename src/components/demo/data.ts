import { m } from '#/paraglide/messages'

export const icon = (name: string) => `/img/icons/${name}.svg`

export type Entry = { id: string; name: () => string; time: string; minutes: number; done?: boolean }

// The sample day of the hero screenshots (public/img/hero-*.webp): the same plant, minutes and plans.
export const PLANT_STAGE = 3
/** Minutes spent today, ready to spend now and kept for later by the 2 hour daily limit. */
export const SPENT = 25
export const READY = 95
export const LATER = 25

export const TODAY: Entry[] = [
  { id: 'walk', name: m.d_a_walk, time: '8:05', minutes: 25, done: true },
  { id: 'focus', name: m.d_a_focus, time: '10:00', minutes: 45, done: true },
  { id: 'workout', name: m.d_a_workout, time: '18:00', minutes: 30 },
  { id: 'reading', name: m.d_a_reading, time: '21:30', minutes: 20 },
]

export const TOMORROW: Entry[] = [
  { id: 'yoga', name: m.d_a_yoga, time: '7:15', minutes: 20 },
  { id: 'language', name: m.d_a_language, time: '12:30', minutes: 15 },
  { id: 'outside', name: m.d_a_outside, time: '16:30', minutes: 45 },
  { id: 'call', name: m.d_a_call, time: '19:30', minutes: 5 },
  { id: 'journal', name: m.d_a_journal, time: '22:00', minutes: 10 },
]
