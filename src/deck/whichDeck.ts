/**
 * Which deck is on stage.
 *
 * The repo carries two running orders over one set of slides: `pitch`, the
 * original deck, and `story`, the version that opens on the hook in SCRIPT.md.
 * The choice is made once, at load, because the engine reads the running order
 * at module scope (turns, chapters, the path). `?deck=story` in the address
 * wins, so a link opens the deck it names; otherwise this browser remembers the
 * last one. Switching (`D`, or the handle top left) reloads into the other deck.
 */
export type DeckName = 'pitch' | 'story'

export const DECK_LABEL: Record<DeckName, string> = { pitch: 'Original', story: 'Story' }

const KEY = 'duo-deck.deck.v1'

const isDeck = (value: unknown): value is DeckName => value === 'pitch' || value === 'story'

function read(): DeckName {
  if (typeof window === 'undefined') return 'pitch'
  const asked = new URLSearchParams(window.location.search).get('deck')
  if (isDeck(asked)) return asked
  try {
    const stored = window.localStorage.getItem(KEY)
    return isDeck(stored) ? stored : 'pitch'
  } catch {
    return 'pitch'
  }
}

export const DECK_NAME: DeckName = read()

export const otherDeck = (name: DeckName): DeckName => (name === 'pitch' ? 'story' : 'pitch')

/** Reload into `name`, on slide `index` (0-based) of that deck. */
export function openDeck(name: DeckName, index: number) {
  try {
    window.localStorage.setItem(KEY, name)
  } catch {
    // The address carries the choice anyway.
  }
  const url = new URL(window.location.href)
  url.searchParams.set('deck', name)
  url.hash = `#${index + 1}`
  window.location.assign(url)
}
