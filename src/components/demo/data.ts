import { m } from '#/paraglide/messages'

export const icon = (name: string) => `/img/icons/${name}.svg`

export type Entry = { id: string; name: () => string; time: string; minutes: number; done?: boolean }

// The sample day of the app's design.
export const TODAY: Entry[] = [
  { id: 'walk', name: m.d_a_walk, time: '8:00', minutes: 20, done: true },
  { id: 'reading', name: m.d_a_reading, time: '13:00', minutes: 15 },
  { id: 'stretch', name: m.d_a_stretch, time: '19:30', minutes: 10 },
]

export const TOMORROW: Entry[] = [
  { id: 'run', name: m.d_a_run, time: '7:30', minutes: 25 },
  { id: 'study', name: m.d_a_study, time: '17:00', minutes: 40 },
  { id: 'garden', name: m.d_a_garden, time: '18:30', minutes: 30 },
]
