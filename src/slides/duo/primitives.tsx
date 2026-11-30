import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useShown } from './useSteps'
import './duo.css'

/*
 * What every slide is made of, in Duolingo's own idiom: a white field, a heavy
 * round title, and pieces that stand up off the page on a darker lip (cards,
 * chips, lesson nodes). Positions are in slide pixels on the 1920 x 1080
 * canvas. ART-DIRECTION.md has the rules.
 */

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')

/** A palette name from index.css. Anything that takes `color` reads `--{color}` and `--{color}-lip`. */
export type Hue = 'feather' | 'macaw' | 'cardinal' | 'bee' | 'fox' | 'beetle' | 'humpback'

export const hue = (color: Hue) =>
  ({ '--hue': `var(--${color})`, '--hue-lip': `var(--${color}-lip)` }) as CSSProperties

/** The slide itself. `serious` drops the Duo costume (registry `serious`). */
export function Field({
  className,
  serious,
  children,
}: {
  className?: string
  serious?: boolean
  children?: ReactNode
}) {
  return <article className={cx('field', serious && 'is-serious', className)}>{children}</article>
}

type AppearProps = {
  on?: boolean
  delay?: number
  /** Waits for the page to land, then pops in (stickers, bubbles). Otherwise it rides in with the page. */
  draw?: boolean
  as?: ElementType
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** Fades in (with a short rise) when `on`; `draw` pieces pop instead, with Duo's overshoot. */
export function Appear({ on = true, delay = 0, draw = false, as: Tag = 'div', className, style, children }: AppearProps) {
  const shown = useShown(on, draw)
  return (
    <Tag
      className={cx(draw ? 'pop' : 'appear', shown && 'is-on', className)}
      style={{ ...style, transitionDelay: shown ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}

/** A slide's title, top left, with an optional unit label over it and body text under it. */
export function Head({
  title,
  kicker,
  color = 'feather',
  children,
  width = 900,
  x = 120,
  y = 110,
  size,
}: {
  title: ReactNode
  /** Duo's unit label: small caps in the unit's colour. */
  kicker?: ReactNode
  color?: Hue
  children?: ReactNode
  width?: number
  x?: number
  y?: number
  size?: 'large' | 'small'
}) {
  return (
    <div className={cx('head', size && `head-${size}`)} style={{ left: x, top: y, width, ...hue(color) }}>
      {kicker ? <p className="t-kicker">{kicker}</p> : null}
      <h1 className="t-title">{title}</h1>
      {children ? <div className="t-body">{children}</div> : null}
    </div>
  )
}

/** A white card on a grey lip, like a Duo lesson tile. `color` fills it instead. */
export function Card({
  color,
  filled,
  className,
  style,
  children,
}: {
  color?: Hue
  filled?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}) {
  return (
    <div
      className={cx('card', color && 'has-hue', filled && 'is-filled', className)}
      style={{ ...(color ? hue(color) : null), ...style }}
    >
      {children}
    </div>
  )
}

/** A Duo button, drawn (slides don't take clicks): a pill on its lip. */
export function Chip({ color = 'feather', outline, children }: { color?: Hue; outline?: boolean; children: ReactNode }) {
  return (
    <span className={cx('chip', outline && 'is-outline')} style={hue(color)}>
      {children}
    </span>
  )
}

/** A speech bubble, as Duo's characters talk in lessons. The tail points `toward` the speaker. */
export function Bubble({
  toward = 'left',
  className,
  style,
  children,
}: {
  toward?: 'left' | 'right' | 'up' | 'down'
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div className={cx('bubble', `bubble-${toward}`, className)} style={style}>
      {children}
    </div>
  )
}

/**
 * The owl: Duolingo's Duo artwork, fitted into a size × size box and sat on
 * its bottom edge, so slides place it as they did the old square drawing.
 * `look` is kept for callers; the artwork has one gaze.
 */
export function Owl({ size = 320, className, style }: { size?: number; look?: 'ahead' | 'left' | 'right' | 'up'; className?: string; style?: CSSProperties }) {
  return (
    <img
      className={cx('owl', className)}
      style={{ objectFit: 'contain', objectPosition: '50% 100%', ...style }}
      src="/assets/brand/duo.png"
      width={size}
      height={size}
      alt="Duo"
      draggable={false}
    />
  )
}

/**
 * A glyph's body on its own lip: the same shape again in the darker band,
 * dropped a few units, the way Duo's buttons and icons get their depth (no
 * outlines).
 */
function Lipped({ d, color }: { d: string; color: Hue }) {
  return (
    <>
      <path d={d} fill={`var(--${color}-lip)`} transform="translate(0 3)" />
      <path d={d} fill={`var(--${color})`} />
    </>
  )
}

/** A soft white shine, top left, as on Duo's hearts and gems. */
const shine = { fill: '#fff', fillOpacity: 0.4 }

/** Small glyphs for Duo's game pieces, drawn in the palette. */
export function Glyph({
  name,
  size = 56,
}: {
  name: 'flame' | 'bolt' | 'heart' | 'gem' | 'mic' | 'mask' | 'chat' | 'shield' | 'lock' | 'flag' | 'plane' | 'clock' | 'spark' | 'people'
  size?: number
}) {
  const shapes: Record<typeof name, ReactNode> = {
    flame: (
      <>
        <Lipped d="M24 4c3 9 14 13 14 26a14 14 0 0 1-28 0c0-7 4-11 6-14 1 4 3 6 5 6 0-7 0-13 3-18Z" color="fox" />
        <path d="M24 26c2 4 7 6 7 11a7 7 0 0 1-14 0c0-4 4-6 7-11Z" fill="var(--bee)" />
      </>
    ),
    bolt: <Lipped d="M27 3 9 27h13l-3 18 18-25H24l3-17Z" color="bee" />,
    heart: (
      <>
        <Lipped d="M24 42S5 30 5 17a10 10 0 0 1 19-4 10 10 0 0 1 19 4c0 13-19 25-19 25Z" color="cardinal" />
        <ellipse cx="13" cy="15" rx="3.5" ry="2.5" transform="rotate(-35 13 15)" {...shine} />
      </>
    ),
    gem: (
      <>
        <Lipped d="M24 44 4 18l8-12h24l8 12-20 26Z" color="macaw" />
        <path d="M12 6l6 12h12l6-12M4 18h40M18 18l6 26 6-26" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
    mic: (
      <>
        <path d="M10 22a14 14 0 0 0 28 0M24 36v8M16 44h16" fill="none" stroke="var(--beetle-lip)" strokeWidth="4" strokeLinecap="round" />
        <Lipped d="M16 12a8 8 0 0 1 16 0v10a8 8 0 0 1-16 0Z" color="beetle" />
        <rect x="19" y="8" width="3.5" height="8" rx="1.75" {...shine} />
      </>
    ),
    mask: (
      <>
        <Lipped d="M4 14c10-4 30-4 40 0 0 14-6 22-14 22-3 0-4-5-6-5s-3 5-6 5C10 36 4 28 4 14Z" color="beetle" />
        <ellipse cx="15" cy="21" rx="5" ry="4" fill="#fff" />
        <ellipse cx="33" cy="21" rx="5" ry="4" fill="#fff" />
      </>
    ),
    chat: (
      <>
        <path d="M44 18v12a4 4 0 0 1-4 4h-2v6l-7-6" fill="none" stroke="var(--macaw-lip)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
        <Lipped d="M6 8h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H18l-8 7v-7H6a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z" color="macaw" />
      </>
    ),
    shield: (
      <>
        <Lipped d="M24 3 6 10v12c0 12 8 20 18 23 10-3 18-11 18-23V10L24 3Z" color="feather" />
        <path d="m16 23 6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    lock: (
      <>
        <path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="var(--hare)" strokeWidth="5" strokeLinecap="round" />
        <rect x="8" y="23" width="32" height="21" rx="6" fill="var(--cardinal-lip)" />
        <rect x="8" y="20" width="32" height="21" rx="6" fill="var(--cardinal)" />
        <circle cx="24" cy="30" r="3.5" fill="#fff" />
      </>
    ),
    flag: (
      <>
        <path d="M11 6v38" stroke="var(--eel)" strokeWidth="4" strokeLinecap="round" />
        <Lipped d="M13 8h24l-6 9 6 9H13Z" color="bee" />
      </>
    ),
    plane: <Lipped d="M24 2c2 0 3.5 2 3.5 5v11l15 9v5l-15-4v9l5 4v4L24 43l-8.5 2v-4l5-4v-9l-15 4v-5l15-9V7c0-3 1.5-5 3.5-5Z" color="macaw" />,
    clock: (
      <>
        <Lipped d="M24 4a20 20 0 1 1 0 40 20 20 0 0 1 0-40Z" color="fox" />
        <circle cx="24" cy="24" r="14" fill="#fff" />
        <path d="M24 15v9l6 4" fill="none" stroke="var(--eel)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    /* AI: the sparkle the prototype puts on Lily. */
    spark: (
      <>
        <Lipped d="M20 4c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16Z" color="beetle" />
        <Lipped d="M38 28c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Z" color="beetle" />
      </>
    ),
    people: (
      <>
        <Lipped d="M33 10a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 16c8 0 13 5 13 11v3H20v-3c0-6 5-11 13-11Z" color="macaw" />
        <Lipped d="M16 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm0 18c9 0 15 5 15 12v4H1v-4c0-7 6-12 15-12Z" color="feather" />
      </>
    ),
  }
  return (
    <svg className="glyph" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {shapes[name]}
    </svg>
  )
}
