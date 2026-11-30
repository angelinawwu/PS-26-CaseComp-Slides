import { Phone, type Screen } from './connect'
import { Appear, Chip, cx, Field, Glyph, Head, hue } from './primitives'
import { useSteps } from './useSteps'
import source from '../../../public/assets/connect/source.json'
import './product.css'

/*
 * The story deck's middle (SCRIPT.md): the product feature by feature, the
 * design choices behind it, and how we built it with AI. A live demo follows
 * the talk, so these slides name each feature and point ahead to it rather
 * than drive the prototype. Every phone is a photograph of the latest push
 * (tools/connect.mjs).
 */

type GlyphName = Parameters<typeof Glyph>[0]['name']
type Point = { title: string; glyph: GlyphName }

/** A short list of glyph lines, a few words each; the details are spoken. */
function Points({ items, className, top = 470 }: { items: Point[]; className?: string; top?: number }) {
  return (
    <ul className={cx('points', className)} style={{ top }}>
      {items.map((item, i) => (
        <Appear as="li" key={item.title} delay={60 * i}>
          <Glyph name={item.glyph} size={56} />
          <b>{item.title}</b>
        </Appear>
      ))}
    </ul>
  )
}

/** Every feature slide says where to see it for real. */
function InTheDemo() {
  return (
    <Appear delay={300} className="in-demo">
      <Chip color="cardinal" outline>
        Live in the demo
      </Chip>
    </Appear>
  )
}

// ---------------------------------------------------------------- Features

export function FeatureLily() {
  return (
    <Field>
      <Head kicker="Features · 1 of 3" color="cardinal" title={<>Warm up with <em>Lily</em></>} width={820}>
        <p>Nobody is listening yet.</p>
      </Head>
      <Points
        items={[
          { title: 'Always available', glyph: 'clock' },
          { title: 'Topic chips when you’re stuck', glyph: 'bolt' },
          { title: 'Scripted in the prototype', glyph: 'chat' },
          { title: 'At launch: Max’s Video Call AI', glyph: 'spark' },
        ]}
      />
      <InTheDemo />
      <Phone screen="lily" width={380} className="feature-phone" />
    </Field>
  )
}

/** A live Duos call, screen by screen: each click brings the next phone forward. */
const DUOS: { screen: Screen; caption: string }[] = [
  { screen: 'duos-lobby', caption: 'Pick a character' },
  { screen: 'duos-call', caption: 'Talk; only the character’s voice is sent' },
  { screen: 'duos-recap', caption: 'Earn XP, keep a phrase' },
]

export function FeatureDuos() {
  const step = useSteps('f-duos', DUOS.length)
  return (
    <Field>
      <Head kicker="Features · 2 of 3" color="cardinal" title={<>A real call, in <em>character</em></>} width={520}>
        <p>Duos matches you with a real learner. Voice only.</p>
      </Head>
      <InTheDemo />
      {DUOS.map((item, i) => (
        <Appear key={item.screen} on={step >= i} className={`call-step call-step-${i}`}>
          <Phone screen={item.screen} width={300} />
          <p className="call-caption" style={hue('cardinal')}>
            <span className="how-n">{i + 1}</span>
            {item.caption}
          </p>
        </Appear>
      ))}
    </Field>
  )
}

export function FeatureRooms() {
  return (
    <Field>
      <Head kicker="Features · 3 of 3 · Super" color="cardinal" title={<>Rooms: walk into a <em>conversation</em></>} width={820}>
        <p>Walk up to someone and you’re talking.</p>
      </Head>
      <Points
        items={[
          { title: 'One on one, or a group', glyph: 'people' },
          { title: 'Matched by language and level', glyph: 'chat' },
          { title: 'Help others with what you know', glyph: 'heart' },
          { title: 'A reason to go Super', glyph: 'gem' },
        ]}
      />
      <InTheDemo />
      <Phone screen="room-setup" width={340} className="rooms-back" />
      <Phone screen="room" width={360} className="rooms-front" />
    </Field>
  )
}

// ---------------------------------------------------------------- Design

/** What the prototype already does, and what launch adds. Honest about which is which. */
const BUILT: Point[] = [
  { title: 'Avatars, never cameras', glyph: 'mask' },
  { title: 'Voice disguised on your phone', glyph: 'mic' },
  { title: 'Filter fails? The call ends', glyph: 'shield' },
  { title: 'No audio recorded', glyph: 'lock' },
]
const AT_LAUNCH: Point[] = [
  { title: 'Age-verified pools', glyph: 'people' },
  { title: 'Personal info muted live', glyph: 'lock' },
  { title: 'One-tap report & block', glyph: 'flag' },
]

export function SafeByDesign() {
  return (
    <Field>
      <Head kicker="Design · Safety" color="humpback" title="Safe by design" width={900}>
        <p>The biggest barrier, so it came first.</p>
      </Head>
      <div className="safe-cols">
        <div>
          <p className="safe-label" style={hue('humpback')}>
            In the prototype
          </p>
          <Points items={BUILT} top={0} className="safe-list" />
        </div>
        <div>
          <p className="safe-label is-later">At launch</p>
          <Points items={AT_LAUNCH} top={0} className="safe-list is-later" />
        </div>
      </div>
      <Phone screen="safety" width={380} className="feature-phone" />
    </Field>
  )
}

/**
 * The flow as a climb: each rung adds one new kind of pressure, so nobody goes
 * from tapping tiles to a room of strangers in one step.
 */
const LADDER: { title: string; body: string; color: 'beetle' | 'feather' | 'macaw' }[] = [
  { title: 'Lily', body: 'Nobody is listening', color: 'beetle' },
  { title: 'Duos', body: 'One person, in character', color: 'feather' },
  { title: 'Rooms', body: 'A crowd, when you’re ready', color: 'macaw' },
]

export function Ladder() {
  const step = useSteps('ladder', LADDER.length)
  return (
    <Field>
      <Head kicker="Design · The flow" color="humpback" title={<>A ladder, not a <em>leap</em></>} width={1100}>
        <p>Each step adds one new kind of pressure.</p>
      </Head>
      <div className="ladder">
        {LADDER.map((rung, i) => (
          <Appear key={rung.title} on={step >= i} className="rung" style={{ ...hue(rung.color), left: 420 * i, top: 300 - 150 * i }}>
            <span className="lesson-node">{i + 1}</span>
            <span className="lesson-label">{rung.title}</span>
            <p className="rung-body">{rung.body}</p>
          </Appear>
        ))}
      </div>
      {/* Duolingo's own art: whoever reaches the top rung. */}
      <Appear on={step >= LADDER.length - 1} delay={160} className="art ladder-art">
        <img src="/assets/art/hiker.png" alt="" />
      </Appear>
    </Field>
  )
}

/**
 * The live call, annotated: four choices that each take some of the fear out.
 * Each click adds a choice and drops its number on the screen it shapes.
 * Marker positions are fractions of the photographed phone.
 */
const STAKES: { title: string; body: string; x: number; y: number }[] = [
  { title: 'A character, not a camera', body: 'Mistakes feel like Lily’s, not yours.', x: 0.5, y: 0.25 },
  { title: 'Half the plan each', body: 'Private roles give you a reason to talk.', x: 0.01, y: 0.45 },
  { title: 'Help only you can see', body: 'Asking for a phrase never shows.', x: 0.01, y: 0.61 },
  { title: 'Three minutes, then done', body: 'Short enough to say yes to.', x: 0.99, y: 0.1 },
]

export function Stakes() {
  const step = useSteps('stakes', STAKES.length)
  const width = 400
  return (
    <Field>
      <Head kicker="Design · The call" color="humpback" title={<>Built to lower the <em>stakes</em></>} width={1000} />
      <ol className="stakes" style={hue('humpback')}>
        {STAKES.map((item, i) => (
          <Appear as="li" key={item.title} on={step >= i}>
            <span className="how-n">{i + 1}</span>
            <span>
              <b>{item.title}</b>
              <span>{item.body}</span>
            </span>
          </Appear>
        ))}
      </ol>
      <div className="stakes-phone" style={{ width, ...hue('humpback') }}>
        <Phone screen="duos-call" width={width} />
        {STAKES.map((item, i) => (
          <Appear key={item.title} on={step >= i} draw className="stakes-pin" style={{ left: `${item.x * 100}%`, top: `${item.y * 100}%` }}>
            <span className="how-n">{i + 1}</span>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

export function Native() {
  return (
    <Field>
      <Head kicker="Design · Fit" color="humpback" title={<>Feels like Duolingo, <em>because it is</em></>} width={900} />
      <Points
        top={420}
        items={[
          { title: 'A tab next to Learn, not a new app', glyph: 'chat' },
          { title: 'Duo’s buttons, colours, type and sounds', glyph: 'heart' },
          { title: 'Ends like a lesson: XP and a phrase', glyph: 'bolt' },
          { title: 'Streak, gems and hearts stay in view', glyph: 'flame' },
        ]}
      />
      <Phone screen="duos-recap" width={330} className="native-back" />
      <Phone screen="home" width={370} className="native-front" />
    </Field>
  )
}

// ---------------------------------------------------------------- Built with AI

/**
 * Where AI did real work, one tool per click, each with a screenshot of it in
 * use. The list names the tool and the job; the screenshot is the proof.
 */
const AI_WORK: { area: string; tool: string; body: string; shot: string; alt: string; fit?: 'contain'; focus?: string }[] = [
  {
    area: 'Research',
    tool: 'Granola',
    body: 'Our Nov 19 call became the decisions: the name, 1:1 first, rooms later.',
    shot: '/assets/ai/granola.jpg',
    alt: 'Granola’s AI notes from the Nov 19 meeting on Duos feature design and go-to-market',
  },
  {
    area: 'Design',
    tool: 'Our own design tool',
    body: 'We designed in code, not Figma: click any element, restyle it, and it saves.',
    shot: '/assets/ai/design-tool.jpg',
    alt: 'The prototype with the team’s design panel open, editing a card’s classes',
    focus: 'right center',
  },
  {
    area: 'Engineering',
    tool: 'Cursor',
    body: 'Its agent built the prototype with us, down to the robot call test.',
    shot: '/assets/ai/cursor.jpg',
    alt: 'Cursor with the prototype open on browser-check.mjs, its agent panel beside it',
  },
  {
    area: 'Art',
    tool: 'Nano Banana',
    body: 'Generated the airport booth you just saw.',
    shot: '/assets/growth/booth.jpg',
    alt: 'The AI-generated Duolingo call booth in an airport',
    fit: 'contain',
  },
]

export function AiTeam() {
  const step = useSteps('ai-team', AI_WORK.length)
  return (
    <Field>
      <Head kicker="Built with AI" color="beetle" title={<>AI was our <em>fifth teammate</em></>} width={1400} />
      <ol className="ai-list" style={hue('beetle')}>
        {AI_WORK.map((item, i) => (
          <Appear as="li" key={item.tool} on={step >= i} className={cx(step === i && 'is-current')}>
            <p className="ai-area">{item.area}</p>
            <b>{item.tool}</b>
            <span>{item.body}</span>
          </Appear>
        ))}
      </ol>
      <div className="ai-shot">
        {AI_WORK.map((item, i) => (
          <img
            key={item.tool}
            src={item.shot}
            alt={item.alt}
            className={cx(step === i && 'is-on', item.fit === 'contain' && 'is-contain')}
            style={{ objectPosition: item.focus }}
          />
        ))}
      </div>
    </Field>
  )
}

/** The deck's own pipeline (tools/prototype-check.mjs → tools/connect.mjs). */
const LOOP: { title: string; body: string }[] = [
  { title: 'Push', body: 'The team pushes the prototype' },
  { title: 'Build', body: 'The deck pulls and builds it' },
  { title: 'Call', body: 'Two robot browsers make a real call' },
  { title: 'Shoot', body: 'Nine fresh screens land here' },
]

export function AiLoop() {
  const step = useSteps('ai-loop', LOOP.length)
  return (
    <Field>
      <Head kicker="Built with AI" color="beetle" title={<>This deck <em>updates itself</em></>} width={1400}>
        <p>Every phone you saw today came from the latest push.</p>
      </Head>
      <div className="loop" style={hue('beetle')}>
        <div className="phase-bar">
          <span style={{ scale: `${step >= LOOP.length - 1 ? 1 : (2 * step + 1) / (2 * LOOP.length)} 1` }} />
        </div>
        {LOOP.map((item, i) => (
          <div key={item.title} className={cx('phase', step >= i && 'is-reached')}>
            <span className="lesson-node">{i + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
      <p className="loop-source">
        Shot from <code>{source.summary}</code>
      </p>
    </Field>
  )
}
