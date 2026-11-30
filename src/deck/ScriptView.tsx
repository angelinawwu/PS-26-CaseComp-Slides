import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { slides } from '../slides/registry'
import { useEdit } from './EditContext'
import { useKeep } from './KeepContext'
import { script, type Line, type Run } from './script'
import { useStepAt } from './SlideStepsContext'
import { clock, parseDuration, useTimeline } from './timing'
import './ScriptView.css'

/** Each presenter keeps one Duo colour, on the strip, the rail and the hand-off. */
const SPEAKER: Record<string, string> = {
  angelina: 'var(--macaw)',
  annabella: 'var(--fox)',
  elisa: 'var(--beetle)',
  ansu: 'var(--feather)',
  everyone: 'var(--bee)',
}
const SPARE = ['var(--cardinal)', 'var(--humpback)', 'var(--mask)']

function colourOf(name: string) {
  const key = name.trim().toLowerCase()
  if (!key) return 'var(--night-line)'
  if (SPEAKER[key]) return SPEAKER[key]
  let hash = 0
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) | 0
  return SPARE[Math.abs(hash) % SPARE.length]!
}

/** Where a script line sits once it's "now": just under the top of the reader. */
const TOP = 12
/** The reading line: whichever entry has crossed it is the slide on screen. */
const LINE = TOP + 28
/** A slide with no time yet still gets a sliver of the strip. */
const UNTIMED = 10

function text(runs: Run[]) {
  return runs.map((run, i) =>
    run.em ? <em key={i}>{run.text}</em> : run.strong ? <strong key={i}>{run.text}</strong> : run.text,
  )
}

function line(item: Line, i: number) {
  if (item.kind === 'cue') return <span className="script-cue-line" key={i}>{text(item.runs)}</span>
  return (
    <span className="script-say" key={i}>
      {item.who ? (
        <b className="script-say-who" style={{ '--who': colourOf(item.who) } as CSSProperties}>
          {item.who}
        </b>
      ) : null}
      {text(item.runs)}
    </span>
  )
}

/**
 * A slide SCRIPT.md doesn't cover yet falls back to its run-sheet note, which
 * mixes directions with lines: quoted text is the line, the rest is quiet.
 */
function words(text: string): ReactNode[] {
  return text.split(/("[^"]+"|“[^”]+”|\bClick:)/).map((part, i) => {
    if (!part) return null
    if (part === 'Click:') return <span className="script-click" key={i}>Click</span>
    if (/^["“]/.test(part)) return <q key={i}>{part.slice(1, -1)}</q>
    return <span className="script-cue" key={i}>{part}</span>
  })
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type ScriptViewProps = {
  index: number
  onPick: (index: number, mode?: 'push' | 'replace') => void
  /** Step-aware turns, the same as the deck's edge zones and arrow keys. */
  onPrev: () => void
  onNext: () => void
  canPrev: boolean
  canNext: boolean
}

/**
 * The deck on a phone: SCRIPT.md as one long script under the slide.
 *
 * The two are tied both ways. Turn the slide, or click through a step on it,
 * and the script glides to the lines for it; scroll the script and the slide
 * follows whichever entry crosses the reading line. A tap on an entry, or on
 * its piece of the strip, jumps there. The bar along the bottom turns the
 * page under a thumb, and its middle opens the list of slides to jump to.
 */
export function ScriptView({ index, onPick, onPrev, onNext, canPrev, canNext }: ScriptViewProps) {
  const { note } = useEdit()
  const { hidden } = useKeep()
  const timeline = useTimeline()
  const stepAt = useStepAt()
  const scroller = useRef<HTMLDivElement>(null)
  const items = useRef(new Map<number, HTMLLIElement>())
  const indexRef = useRef(index)
  indexRef.current = index

  /** The last turn came from the reader's own scroll, so the script is already there. */
  const fromScroll = useRef(false)
  /** The script is gliding to a slide; its scroll events aren't the reader's. */
  const steering = useRef(false)
  const placed = useRef(false)

  const entries = useMemo(
    () =>
      slides.flatMap((def, i) => {
        if (hidden.has(def.id)) return []
        const current = note(def.id)
        return [{ def, i, note: current, colour: colourOf(current.narrator), lines: script.get(def.id) }]
      }),
    [hidden, note],
  )

  const now = entries.find((entry) => entry.i === index)
  const at = now ? timeline.at.get(now.def.id) : undefined
  /** The beat of the script the slide on stage is showing. */
  const beatNow =
    now?.lines && stepAt?.id === now.def.id ? Math.min(stepAt.step, now.lines.beats.length - 1) : 0

  // Slide → script.
  useEffect(() => {
    if (fromScroll.current) {
      fromScroll.current = false
      return
    }
    const box = scroller.current
    const entry = items.current.get(index)
    if (!box || !entry) return
    // Past the first step, the beat being said comes to the top, under a sliver of the one before.
    const beat = beatNow > 0 ? entry.querySelectorAll<HTMLElement>('.script-beat')[beatNow] : undefined
    const top = beat ? beat.offsetTop - TOP - 36 : entry.offsetTop - TOP

    const first = !placed.current
    placed.current = true
    steering.current = true
    const release = () => {
      steering.current = false
    }
    box.scrollTo({ top, behavior: first || calm() ? 'auto' : 'smooth' })
    // `scrollend` ends the glide; the timer covers a scroll that had nowhere to go.
    box.addEventListener('scrollend', release, { once: true })
    const timer = window.setTimeout(release, 700)
    return () => {
      window.clearTimeout(timer)
      box.removeEventListener('scrollend', release)
    }
    // `entries` too: once the notes load, every line moves.
  }, [index, beatNow, entries])

  // Script → slide.
  useEffect(() => {
    const box = scroller.current
    if (!box) return
    let frame = 0

    const onScroll = () => {
      if (steering.current) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const line = box.scrollTop + LINE
        let pick = entries[0]?.i
        for (const { i } of entries) {
          const el = items.current.get(i)
          if (!el || el.offsetTop > line) break
          pick = i
        }
        if (pick === undefined || pick === indexRef.current) return
        fromScroll.current = true
        onPick(pick, 'replace')
      })
    }
    // A finger on the script takes over from a glide in progress.
    const takeOver = () => {
      steering.current = false
    }

    box.addEventListener('scroll', onScroll, { passive: true })
    box.addEventListener('touchstart', takeOver, { passive: true })
    box.addEventListener('wheel', takeOver, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      box.removeEventListener('scroll', onScroll)
      box.removeEventListener('touchstart', takeOver)
      box.removeEventListener('wheel', takeOver)
    }
  }, [entries, onPick])

  const [menuOpen, setMenuOpen] = useState(false)
  const menu = useRef<HTMLOListElement>(null)
  const place = entries.findIndex((entry) => entry.i === index) + 1

  // The list opens on the slide you're on, and a tap outside or Esc puts it away.
  useEffect(() => {
    if (!menuOpen) return
    menu.current?.querySelector<HTMLElement>('[aria-current]')?.scrollIntoView({ block: 'center' })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const speakers = useMemo(() => {
    const seen = new Map<string, string>()
    for (const { note: n, colour } of entries) {
      const name = n.narrator.trim()
      if (name && !seen.has(name)) seen.set(name, colour)
    }
    return [...seen]
  }, [entries])

  return (
    <section className="script" aria-label="Script">
      <header className="script-head" style={{ '--who': now?.colour } as CSSProperties}>
        <div className="script-now">
          <span className="script-now-who">{now?.note.narrator || 'No presenter'}</span>
          {at ? (
            <span className="script-now-clock">
              {clock(at.start)} <span>of {clock(timeline.total)}</span>
            </span>
          ) : null}
        </div>

        {/* The talk end to end, one piece per slide, sized by its time. */}
        <div className="script-strip">
          {entries.map(({ def, i, note: n, colour }) => (
            <button
              type="button"
              key={def.id}
              className={i === index ? 'script-seg is-now' : i < index ? 'script-seg is-past' : 'script-seg'}
              style={{ '--who': colour, flexGrow: parseDuration(n.time) ?? UNTIMED } as CSSProperties}
              aria-label={`${def.title}, ${n.narrator || 'no presenter'}`}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => onPick(i)}
            />
          ))}
        </div>

        <ul className="script-legend">
          {speakers.map(([name, colour]) => (
            <li key={name} style={{ '--who': colour } as CSSProperties}>
              {name}
            </li>
          ))}
        </ul>
      </header>

      <div className="script-scroll" ref={scroller}>
        <ol className="script-list">
          {entries.map(({ def, i, note: n, colour, lines }, at) => {
            const next = entries[at + 1]
            const handoff =
              next && next.note.narrator.trim() && next.note.narrator.trim() !== n.narrator.trim()
                ? next
                : null
            return (
              <li
                key={def.id}
                ref={(el) => {
                  if (el) items.current.set(i, el)
                  else items.current.delete(i)
                }}
                className={i === index ? 'script-line is-now' : 'script-line'}
                style={{ '--who': colour } as CSSProperties}
                aria-current={i === index ? 'step' : undefined}
              >
                <button type="button" onClick={() => onPick(i)}>
                  <span className="script-meta">
                    <span className="script-who">{n.narrator || 'No presenter'}</span>
                    {n.time ? <span className="script-time">{n.time}</span> : null}
                  </span>
                  <span className="script-title">{def.title}</span>
                  {lines ? (
                    lines.beats.map((beat, k) => (
                      <span
                        key={k}
                        className={
                          i !== index ? 'script-beat' : k === beatNow ? 'script-beat is-now' : 'script-beat is-off'
                        }
                      >
                        {k > 0 ? <span className="script-click">Click</span> : null}
                        {beat.screen.length ? (
                          <span className="script-screen" aria-label="On the slide">
                            {beat.screen.map((words, w) => (
                              <q key={w}>{words}</q>
                            ))}
                          </span>
                        ) : null}
                        {beat.lines.map(line)}
                      </span>
                    ))
                  ) : (
                    <span className="script-words">
                      {n.notes.trim() ? words(n.notes) : <span className="script-cue">No script yet.</span>}
                      <span className="script-missing">Not in SCRIPT.md yet</span>
                    </span>
                  )}
                  {handoff ? (
                    <span className="script-handoff" style={{ '--who': handoff.colour } as CSSProperties}>
                      Hand to <b>{handoff.note.narrator}</b>
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ol>
        <div className="script-tail" aria-hidden="true" />
      </div>

      <nav className="script-nav" aria-label="Slides">
        {menuOpen ? (
          <>
            <div className="script-menu-scrim" aria-hidden="true" onClick={() => setMenuOpen(false)} />
            <ol className="script-menu" id="script-menu" ref={menu}>
              {entries.map(({ def, i, note: n, colour }, at) => (
                <li key={def.id} style={{ '--who': colour } as CSSProperties}>
                  <button
                    type="button"
                    aria-current={i === index ? 'page' : undefined}
                    onClick={() => {
                      setMenuOpen(false)
                      onPick(i)
                    }}
                  >
                    <span className="script-menu-num">{at + 1}</span>
                    <span className="script-menu-title">{def.title}</span>
                    <span className="script-menu-who">{n.narrator}</span>
                  </button>
                </li>
              ))}
            </ol>
          </>
        ) : null}

        <button type="button" className="script-nav-turn" aria-label="Previous" disabled={!canPrev} onClick={onPrev}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          className="script-nav-menu"
          aria-expanded={menuOpen}
          aria-controls="script-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="script-nav-place">
            {place} <span>/ {entries.length}</span>
          </span>
          <span className="script-nav-title">{now?.def.title}</span>
        </button>
        <button type="button" className="script-nav-turn" aria-label="Next" disabled={!canNext} onClick={onNext}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
    </section>
  )
}
