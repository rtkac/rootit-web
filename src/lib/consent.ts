import { useSyncExternalStore } from 'react'

import { stopAnalytics } from './analytics'

// Cookie consent. Only Google Analytics needs it: the language lives in the URL, and nothing else on the site stores
// anything in the browser. The choice itself is kept in localStorage without asking, because remembering it is
// strictly necessary. The Privacy Policy ("This website, cookies and email") describes all of this: keep them in step.

/** The Google Analytics 4 measurement ID from .env. Empty means no analytics, and then no banner either. */
export const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() ?? ''

const KEY = 'rootit.consent'
/** Raise this when the banner starts asking about something new (another tool or purpose): everyone is asked again. */
const VERSION = 1
/** A choice is kept for 6 months, as the French regulator (CNIL) recommends, then the banner asks again. */
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000

type Choice = { v: number; analytics: boolean; at: number }

type State = {
  /** False on the server and before hydration, where the stored choice is unknown: nothing is shown then. */
  ready: boolean
  /** True when the visitor allowed analytics and the choice is still valid. */
  analytics: boolean
  /** The banner is visible: no valid choice yet, or the visitor opened Cookie settings. */
  open: boolean
  /** Opened from Cookie settings, so the banner takes focus (a first visit must not steal it). */
  reopened: boolean
}

const SERVER: State = { ready: false, analytics: false, open: false, reopened: false }

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY)
    const c = raw ? (JSON.parse(raw) as Partial<Choice>) : null
    if (c?.v === VERSION && typeof c.analytics === 'boolean' && typeof c.at === 'number' && Date.now() - c.at < MAX_AGE_MS) {
      return { v: c.v, analytics: c.analytics, at: c.at }
    }
  } catch {
    // Storage blocked or the value is damaged: ask again.
  }
  return null
}

let state: State | null = null
const listeners = new Set<() => void>()

function getState(): State {
  if (!state) {
    const choice = GA_ID ? readChoice() : null
    state = { ready: true, analytics: choice?.analytics === true, open: GA_ID !== '' && !choice, reopened: false }
  }
  return state
}

function setState(next: State) {
  state = next
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useConsent = (): State => useSyncExternalStore(subscribe, getState, () => SERVER)

/** Saves the visitor's answer. Declining also stops analytics already running and deletes its cookies. */
export function choose(analytics: boolean) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics, at: Date.now() } satisfies Choice))
  } catch {
    // Not saved (private mode with storage blocked): the choice holds until the page is closed.
  }
  // Allowing is handled by useAnalytics, which starts Google Analytics and counts the current page.
  if (!analytics) stopAnalytics(GA_ID)
  setState({ ready: true, analytics, open: false, reopened: false })
}

/** Cookie settings in the footer: shows the banner again so the visitor can change or withdraw their choice. */
export function openConsent() {
  setState({ ...getState(), open: true, reopened: true })
}
