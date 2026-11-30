import { Appear, cx, Field, Glyph, Head, hue } from './primitives'
import { useSteps } from './useSteps'
import './market.css'

/*
 * The story deck's market slides (SCRIPT.md): where Duos sits against what
 * learners use today, why only Duolingo can run it, and the ask that closes the
 * talk. Figures are from Duolingo's Q3 2026 shareholder letter; the rest is the
 * team's GTM doc (BRIEF.md).
 */

type GlyphName = Parameters<typeof Glyph>[0]['name']

// ---------------------------------------------------------------- The landscape

/** What a speaking partner has to be. Each one answers a fear from the problem unit. */
const NEEDS = ['Real people', 'You stay anonymous', 'Structured, like a lesson', 'Part of a daily habit']

/** What learners use today, and which needs each meets. Duos arrives on the click. */
const RIVALS: { title: string; examples: string; has: boolean[] }[] = [
  { title: 'Exchange apps', examples: 'HelloTalk, Tandem', has: [true, false, false, false] },
  { title: 'Paid tutors', examples: 'italki, Preply', has: [true, false, true, false] },
  { title: 'AI partners', examples: 'Video Call with Lily, Speak', has: [false, true, true, true] },
]

function Mark({ yes }: { yes: boolean }) {
  return (
    <span className={cx('grid-mark', yes && 'is-yes')} aria-label={yes ? 'Yes' : 'No'}>
      {yes ? (
        <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
          <path d="m12 25 8 8 16-17" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  )
}

export function Landscape() {
  const step = useSteps('landscape', 2)
  return (
    <Field>
      <Head kicker="Solution · The landscape" color="macaw" title={<>Everyone else is <em>missing a piece</em></>} width={1400} />
      <div className="grid" style={hue('macaw')}>
        <span />
        {NEEDS.map((need) => (
          <p key={need} className="grid-need">
            {need}
          </p>
        ))}
        {RIVALS.map((rival) => (
          <div key={rival.title} className="grid-row">
            <p className="grid-name">
              <b>{rival.title}</b>
              <span>{rival.examples}</span>
            </p>
            {rival.has.map((yes, i) => (
              <Mark key={NEEDS[i]} yes={yes} />
            ))}
          </div>
        ))}
        <Appear on={step > 0} className="grid-row is-duos" style={hue('feather')}>
          <p className="grid-name">
            <b>Duolingo Duos</b>
            <span>All four, in the app you already open</span>
          </p>
          {NEEDS.map((need) => (
            <Mark key={need} yes />
          ))}
        </Appear>
      </div>
    </Field>
  )
}

// ---------------------------------------------------------------- The edge

/**
 * Peer practice lives or dies on whether someone at your level is online.
 * Duolingo already has the crowd, the subscribers and Lily's AI.
 */
const EDGE: { n: string; title: string; body: string }[] = [
  { n: '64.9M', title: 'people learn every day', body: 'Someone at your level is always online.' },
  { n: '13.1M', title: 'already pay', body: 'Rooms gives them one more reason to.' },
  { n: 'Lily', title: 'already talks', body: 'Duolingo’s AI can already hold a call.' },
]

export function Edge() {
  const step = useSteps('edge', EDGE.length)
  return (
    <Field>
      <Head kicker="Growth · Why Duolingo" color="fox" title={<>Duolingo already has the <em>crowd</em></>} width={1400}>
        <p>A talking app only works if someone’s there to talk to.</p>
      </Head>
      <div className="edge" style={hue('fox')}>
        {EDGE.map((item, i) => (
          <Appear key={item.n} on={step >= i} className="edge-item">
            <span className="edge-n">{item.n}</span>
            <b>{item.title}</b>
            <p>{item.body}</p>
          </Appear>
        ))}
      </div>
      <p className="source-line">Duolingo Q3 2026 shareholder letter</p>
    </Field>
  )
}

// ---------------------------------------------------------------- The ask

const ASK: { area: string; title: string; body: string; glyph: GlyphName }[] = [
  { area: 'Who', title: '30+ day streaks', body: 'Each brings a friend', glyph: 'flame' },
  { area: 'What we need', title: 'Lily’s AI and age pools', body: 'Both exist at Duolingo', glyph: 'shield' },
  { area: 'Success', title: 'Our three targets', body: 'Or we rethink it', glyph: 'flag' },
]

export function Ask() {
  return (
    <Field>
      <Head kicker="The ask" color="feather" title={<>A six-week <em>beta</em></>} width={1400}>
        <p>Spanish and Mandarin first, the way the prototype runs.</p>
      </Head>
      <div className="marks ask" style={{ gridTemplateColumns: `repeat(${ASK.length}, 1fr)` }}>
        {ASK.map((item, i) => (
          <Appear key={item.area} delay={80 * i} className="mark">
            <Glyph name={item.glyph} size={128} />
            <p className="ask-area" style={hue('feather')}>
              {item.area}
            </p>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </Appear>
        ))}
      </div>
    </Field>
  )
}
