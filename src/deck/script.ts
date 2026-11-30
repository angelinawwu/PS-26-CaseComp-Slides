import source from '../../SCRIPT.md?raw'
import { decks } from '../slides/registry'

/**
 * SCRIPT.md, read as data for the phone's script (ScriptView.tsx).
 *
 * The read-along script is the one the team keeps up to date with the slides,
 * so the phone reads it rather than a copy: every edit to SCRIPT.md lands on
 * the phone straight away under `npm run dev`, and in the next build.
 *
 * Each `### N · Title · Speaker (0:20)` section is slide N of the story deck.
 * Inside it, a section is cut into beats at every `**[CLICK]**`, so beat k is
 * what's said while the slide shows step k. Kept: the spoken lines (`>`), and
 * the words on screen (the quotes in `On the slide:` and `Step N:`). Dropped:
 * everything else, so the phone shows lines to say, not stage directions.
 */

export type Run = { text: string; em?: boolean; strong?: boolean }

/** One paragraph to say. `who` names the speaker when the beat is shared. `cue` is a short direction. */
export type Line = { kind: 'say' | 'cue'; runs: Run[]; who?: string }

export type Beat = {
  /** Words on the slide at this step, as written in quotes. */
  screen: string[]
  lines: Line[]
}

export type SlideScript = { beats: Beat[]; handoff?: string }

/** `*em*` and `**strong**`, with `\*` kept as a plain asterisk. */
function runs(text: string): Run[] {
  const out: Run[] = []
  const clean = text.replace(/\\\*/g, '\uE000').replace(/\s*⚠\s*/g, ' ').trim()
  for (const part of clean.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/)) {
    if (!part) continue
    const plain = (s: string) => s.replace(/\uE000/g, '*')
    if (part.startsWith('**')) out.push({ text: plain(part.slice(2, -2)), strong: true })
    else if (part.startsWith('*') && part.length > 2) out.push({ text: plain(part.slice(1, -1)), em: true })
    else out.push({ text: plain(part) })
  }
  return out
}

/** A spoken paragraph: an optional `**Name:**`, then lines and `*(directions)*`. */
function lines(paragraph: string): Line[] {
  let text = paragraph
  let who: string | undefined
  const named = /^\*\*([^*:]+):\*\*\s*/.exec(text)
  if (named) {
    who = named[1]!.trim()
    text = text.slice(named[0].length)
  }
  const out: Line[] = []
  for (const part of text.split(/(\*\([^)]*\)\*)/)) {
    const t = part.trim()
    if (!t) continue
    if (t.startsWith('*(')) out.push({ kind: 'cue', runs: [{ text: t.slice(2, -2) }] })
    else out.push({ kind: 'say', runs: runs(t), who })
  }
  return out
}

/** The quoted words in an `On the slide:` description. */
function quotes(text: string) {
  return [...text.matchAll(/"([^"]+)"/g)].map((m) => runs(m[1]!).map((r) => r.text).join(''))
}

function parse(markdown: string) {
  const story = decks.story
  const byId = new Map<string, SlideScript>()
  const lines_ = markdown.split('\n')

  let current: SlideScript | null = null
  let beat = 0
  let say: string[] = []
  /** Where the `On the slide` text in progress belongs, if any. */
  let screen: { beat: number; text: string } | null = null

  const at = (k: number) => {
    const beats = current!.beats
    while (beats.length <= k) beats.push({ screen: [], lines: [] })
    return beats[k]!
  }
  const flushSay = () => {
    if (current && say.length) at(beat).lines.push(...lines(say.join(' ')))
    say = []
  }
  const flushScreen = () => {
    if (current && screen) at(screen.beat).screen.push(...quotes(screen.text))
    screen = null
  }
  const close = () => {
    flushSay()
    flushScreen()
    if (current) {
      // The last click turns the page; it doesn't open a beat of its own.
      while (current.beats.length > 1 && isEmpty(current.beats.at(-1)!)) current.beats.pop()
    }
    current = null
  }

  for (const raw of lines_) {
    const line = raw.trimEnd()
    const head = /^###\s+(\d+)\s+·/.exec(line)
    if (head) {
      close()
      const def = story[Number(head[1]) - 1]
      if (def) {
        current = { beats: [{ screen: [], lines: [] }] }
        byId.set(def.id, current)
        beat = 0
      }
      continue
    }
    if (/^(##\s|---)/.test(line)) {
      close()
      continue
    }
    if (!current) continue

    if (line.startsWith('>')) {
      flushScreen()
      const text = line.replace(/^>\s?/, '')
      if (text.trim()) say.push(text.trim())
      else flushSay()
      continue
    }
    flushSay()

    if (line.includes('**[CLICK]**')) {
      flushScreen()
      const handoff = /\*\*→\s*([^*]+)\*\*/.exec(line)
      if (handoff) current.handoff = handoff[1]!.trim()
      beat++
      continue
    }
    const onSlide = /^\*\*On the slide:\*\*\s*(.*)$/.exec(line)
    const step = /^Step (\d+):\s*(.*)$/.exec(line)
    if (onSlide || step) {
      flushScreen()
      screen = onSlide
        ? { beat, text: onSlide[1]! }
        : { beat: beat + Number(step![1]) - 1, text: step![2]! }
      continue
    }
    if (!line.trim()) {
      flushScreen()
      continue
    }
    // A wrapped line of the slide's description, or a direction paragraph (dropped).
    if (screen) screen.text += ` ${line.trim()}`
  }
  close()
  return byId
}

function isEmpty(beat: Beat) {
  return beat.screen.length === 0 && beat.lines.length === 0
}

export const script = parse(source)

if (import.meta.env.DEV) {
  const missing = decks.story.filter((def) => !script.has(def.id)).map((def) => def.id)
  if (missing.length) console.warn('SCRIPT.md has no section for these slides:', missing.join(', '))
}
