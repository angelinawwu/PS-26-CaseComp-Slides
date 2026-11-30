import { useSyncExternalStore } from 'react'

/**
 * A phone held upright. The deck stops being a stage and becomes a script
 * reader: the slide pinned on top, the words to say scrolling under it
 * (ScriptView.tsx). Turned sideways, a phone gets the plain full-screen deck.
 */
const QUERY = '(max-width: 820px) and (orientation: portrait)'

function subscribe(onChange: () => void) {
  const list = window.matchMedia(QUERY)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}

export function useCompact() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}
