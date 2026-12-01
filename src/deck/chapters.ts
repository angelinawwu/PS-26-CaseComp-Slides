import { slides, type SlideDef } from '../slides/registry'

/**
 * Inclusive slices of `slides`, in deck order. `to` is the last id of the
 * chapter. On the path (SlideRoute) each chapter is a unit with its own colour,
 * the way Duolingo colours the units of a course. An `untagged` chapter
 * shows no chapter tag in the slide's corner.
 */
export const CHAPTERS: { label: string; from: string; to: string; color: Unit; untagged?: boolean }[] = [
  { label: 'Hook', from: 'cover', to: 'team', color: 'feather', untagged: true },
  { label: 'Problem', from: 'keep', to: 'problem', color: 'beetle' },
  { label: 'Solution', from: 'enter', to: 'landscape', color: 'macaw' },
  { label: 'Product', from: 'f-lily', to: 'stakes', color: 'cardinal' },
  { label: 'Growth', from: 'edge', to: 'measure', color: 'fox' },
  { label: 'Built with AI', from: 'hood', to: 'ai-loop', color: 'beetle' },
  { label: 'Close', from: 'ask', to: 'ending', color: 'feather' },
]

/** A palette name from index.css; the path reads `--{name}` and `--{name}-lip`. */
export type Unit = 'feather' | 'beetle' | 'macaw' | 'fox' | 'cardinal' | 'bee' | 'humpback'

export type Chapter = { label: string; color: Unit; slides: { def: SlideDef; index: number }[] }

/** The chapter a slide sits in, or null if none claims it. */
export function chapterOf(id: string): { label: string; color: Unit; untagged?: boolean } | null {
  const at = slides.findIndex((slide) => slide.id === id)
  const found = CHAPTERS.find(({ from, to }) => {
    const start = slides.findIndex((slide) => slide.id === from)
    const end = slides.findIndex((slide) => slide.id === to)
    return at >= start && at <= end
  })
  return found ? { label: found.label, color: found.color, untagged: found.untagged } : null
}

/** Chapters as slices of the registry; anything unclaimed lands under "Elsewhere". */
export function chapters(): Chapter[] {
  const claimed = new Set<number>()
  const list = CHAPTERS.map(({ label, from, to, color }) => {
    const start = slides.findIndex((slide) => slide.id === from)
    const end = slides.findIndex((slide) => slide.id === to)
    const slice = slides.slice(start, end + 1).map((def) => {
      const index = slides.indexOf(def)
      claimed.add(index)
      return { def, index }
    })
    return { label, color, slides: slice }
  })

  const rest = slides
    .map((def, index) => ({ def, index }))
    .filter(({ index }) => !claimed.has(index))

  return rest.length ? [...list, { label: 'Elsewhere', color: 'bee' as const, slides: rest }] : list
}
