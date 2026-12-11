import { useRouterState } from '@tanstack/react-router'

import { getLocale } from '#/paraglide/runtime'

/** The language of the current URL. Re-renders the caller when the URL changes, so a switch needs no reload. */
export function useLocale() {
  useRouterState({ select: (s) => s.location.publicHref })
  return getLocale()
}
