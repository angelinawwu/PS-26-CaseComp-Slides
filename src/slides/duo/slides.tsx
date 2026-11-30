import type { CSSProperties } from 'react'
import { PeerAvatar } from './avatars'
import { LiveConnect, Phone, type Screen } from './connect'
import { Appear, Bubble, Card, Chip, cx, Field, Glyph, Head, hue, Owl, type Hue } from './primitives'
import { useSteps } from './useSteps'
import './slides.css'

/*
 * The deck, in registry order. Intro and problem slides are drafted from the
 * team's research notes, the solution and demo from Ansu's Duolingo Duos
 * prototype (BRIEF.md). The rest are stubs: a title, the ideas already on the
 * table, and a "to build" sticker so nobody presents one by accident.
 */

// ---------------------------------------------------------------- Intro

/** Each card takes its colour from the background in that person's avatar. */
const TEAM: { name: string; role: string; color: string; avatar: string }[] = [
  { name: 'Angelina', role: 'Product design', color: '#d55da5', avatar: '/assets/team/angelina.jpg' },
  { name: 'Annabella', role: 'Product growth', color: '#faa3d6', avatar: '/assets/team/annabella.jpg' },
  { name: 'Elisa', role: 'Product management', color: '#43b488', avatar: '/assets/team/elisa.jpg' },
  { name: 'Ansu', role: 'Product management', color: '#2661ad', avatar: '/assets/team/ansu.jpg' },
]

export function Cover() {
  return (
    <Field className="cover">
      <Head
        kicker="Duolingo case competition · 2026"
        title={
          <>
            Duolingo
            <br />
            <em>Duos</em>
          </>
        }
        y={250}
        width={900}
        size="large"
      >
        <p>Real speaking practice, without the fear of talking to strangers.</p>
      </Head>
      <Appear className="cover-chip" delay={120}>
        <Chip>Let’s talk</Chip>
      </Appear>
      <Owl className="cover-owl" size={520} look="left" />
      <Appear draw className="cover-bubble" delay={150}>
        <Bubble toward="down">¡Hola!</Bubble>
      </Appear>
      {/* Who you could be talking to: Lily (AI) and a real learner, as Duos draws them. */}
      <div className="cover-tile cover-lily">
        <img className="lily-art" src="/assets/art/lily.png" alt="" />
      </div>
      <div className="cover-tile cover-peer">
        <PeerAvatar preset={0} />
      </div>
    </Field>
  )
}

export function Team() {
  return (
    <Field>
      <Head kicker="Intro" title="Who we are" />
      <div className="team">
        {TEAM.map((person, i) => (
          <Appear key={person.name} delay={60 * i}>
            <Card className="team-card">
              <span className="team-avatar" style={{ '--hue': person.color } as CSSProperties}>
                <img src={person.avatar} alt="" />
              </span>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </Card>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

/** Today's lesson: the talk as a Duo path, one node per unit. The problem node is what the next slide opens out of. */
const LESSON: { label: string; color: Hue; iris?: boolean }[] = [
  { label: 'Problem', color: 'beetle', iris: true },
  { label: 'Solution', color: 'macaw' },
  { label: 'Demo', color: 'cardinal' },
  { label: 'Growth', color: 'fox' },
]

export function Agenda() {
  return (
    <Field>
      <Head kicker="Intro" title="Today’s lesson" />
      <div className="lesson">
        {LESSON.map((unit, i) => (
          <div key={unit.label} className="lesson-stop" style={{ ...hue(unit.color), top: i % 2 ? 90 : 0 }}>
            <span className="lesson-node" data-iris={unit.iris || undefined}>
              {i + 1}
            </span>
            <span className="lesson-label">{unit.label}</span>
          </div>
        ))}
      </div>
      <Owl className="agenda-owl" size={300} look="left" />
    </Field>
  )
}

// ---------------------------------------------------------------- Problem

const HEARD: { title: string; body: string; glyph: Parameters<typeof Glyph>[0]['name'] }[] = [
  { title: 'Tries to do too much', body: 'Every skill at once, none of them deep.', glyph: 'gem' },
  { title: 'Misses spoken words', body: 'Speech recognition fails on real speech.', glyph: 'mic' },
  { title: 'Practice, not teaching', body: 'Drills without the why behind them.', glyph: 'bolt' },
  { title: 'Game over learning', body: 'The streak matters more than the skill.', glyph: 'flame' },
  { title: 'No real conversation', body: 'Nobody to actually talk to.', glyph: 'chat' },
  { title: 'Slang and tones', body: 'Textbook phrases; Mandarin tones go unchecked.', glyph: 'heart' },
]

export function Heard() {
  const step = useSteps('heard', HEARD.length + 1)
  return (
    <Field>
      <Head kicker="Problem" color="beetle" title="What learners told us" />
      <div className="heard">
        {HEARD.map((item, i) => (
          <Appear key={item.title} on={step > i}>
            <Card className="heard-card">
              <Glyph name={item.glyph} size={52} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Card>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

type GlyphName = Parameters<typeof Glyph>[0]['name']

/**
 * A row of big glyphs, each with a word or two under it and no card around
 * it: the content slides' answer to the story deck's statement slides.
 */
type Mark = { title: string; body?: string } & ({ glyph: GlyphName } | { art: string })

export function Marks({ items, on = true, className }: { items: Mark[]; on?: boolean; className?: string }) {
  return (
    <div className={cx('marks', className)} style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
      {items.map((item, i) => (
        <Appear key={item.title} on={on} delay={80 * i} className="mark">
          {'art' in item ? <img className="mark-art" src={item.art} alt="" /> : <Glyph name={item.glyph} size={128} />}
          <h3>{item.title}</h3>
          {item.body ? <p>{item.body}</p> : null}
        </Appear>
      ))}
    </div>
  )
}

const KEEP: Mark[] = [
  { title: 'Instant rewards', art: '/assets/art/rewards.png' },
  { title: 'A reason to come back', art: '/assets/art/torchbearer.png' },
  { title: 'The owl', art: '/assets/art/owl.png' },
]

export function Keep() {
  return (
    <Field>
      <Head kicker="Problem" color="beetle" title="What Duolingo gets right">
        <p>Whatever we add has to keep all three.</p>
      </Head>
      <Marks items={KEEP} />
    </Field>
  )
}

/** The serious one: the costume comes off for the problem statement. */
export function Problem() {
  return (
    <Field serious>
      <Head
        kicker="The problem"
        y={300}
        width={1500}
        title={
          <>
            Real speaking skill — <b>natural conversation, slang, confidence</b> — is hard to
            build without losing what makes Duolingo fun.
          </>
        }
      />
    </Field>
  )
}

// ---------------------------------------------------------------- Solution

/** The product in one line and two phones; How a call works has the steps. */
export function Solution() {
  return (
    <Field>
      <Head kicker="Solution" color="macaw" title={<>Talk with Lily or a <em>real learner</em></>} y={330} width={860}>
        <p>Your avatar does the talking. Then, when you’re ready, a whole room.</p>
      </Head>
      <Phone screen="lily" width={330} className="solution-back" />
      <Phone screen="home" width={390} className="solution-front" />
    </Field>
  )
}

/**
 * The judges asked why a person beats the AI. Two statements, the way the
 * story deck's Fear slide runs: Lily first, then the real learner on a click,
 * and Lily's line steps back. Lily stays in the product as the warm-up.
 */
export function Why() {
  const step = useSteps('why', 2)
  return (
    <Field className="why">
      <p className="t-kicker say-kicker" style={hue('macaw')}>
        Solution · Why a real person
      </p>
      <div className={cx('why-row why-lily', step > 0 && 'is-past')}>
        <span className="why-tile">
          <img className="lily-art" src="/assets/art/lily.png" alt="" />
        </span>
        <span>
          <span className="why-line">Lily gets you talking.</span>
          <span className="why-sub">Always there, but too agreeable to push you.</span>
        </span>
      </div>
      <Appear on={step > 0} className="why-row why-peer" style={hue('macaw')}>
        <span className="why-tile">
          <PeerAvatar preset={1} />
        </span>
        <span>
          <span className="why-line">
            People get you <em>fluent</em>.
          </span>
          <span className="why-sub">Slang, humour, and someone counting on you.</span>
        </span>
      </Appear>
    </Field>
  )
}

/** A call, screen by screen: each click brings the next phone forward. */
const CALL: { screen: Screen; caption: string }[] = [
  { screen: 'precall', caption: 'Choose how you look and sound' },
  { screen: 'call', caption: 'Talk; your avatar speaks for you' },
  { screen: 'recap', caption: 'Earn XP for a real conversation' },
]

export function How() {
  const step = useSteps('how', CALL.length)
  return (
    <Field>
      <Head kicker="Solution" color="macaw" title="How a call works" width={520} />
      {CALL.map((item, i) => (
        <Appear key={item.screen} on={step >= i} className={`call-step call-step-${i}`}>
          <Phone screen={item.screen} width={300} />
          <p className="call-caption" style={hue('macaw')}>
            <span className="how-n">{i + 1}</span>
            {item.caption}
          </p>
        </Appear>
      ))}
    </Field>
  )
}

/** Five protections, a few words each; the details are spoken. */
const GUARDIAN: { title: string; glyph: GlyphName }[] = [
  { title: 'Age-verified pools', glyph: 'shield' },
  { title: 'Face hidden by default', glyph: 'mask' },
  { title: 'Real or synthetic voice', glyph: 'mic' },
  { title: 'Personal info muted live', glyph: 'lock' },
  { title: 'One-tap report & block', glyph: 'flag' },
]

export function Safety() {
  return (
    <Field>
      <Head kicker="Solution · Duo Guardian" color="macaw" title="Safe by design" width={900}>
        <p>Safety comes first.</p>
      </Head>
      <ul className="guardian">
        {GUARDIAN.map((item, i) => (
          <Appear as="li" key={item.title} delay={60 * i}>
            <Glyph name={item.glyph} size={56} />
            <b>{item.title}</b>
          </Appear>
        ))}
      </ul>
      <Phone screen="guardian" width={390} className="guardian-phone" />
    </Field>
  )
}

// ---------------------------------------------------------------- Demo

/** The prototype's own shortcuts, for whoever is driving. */
const KEYS: [string, string][] = [
  ['L', 'Call Lily'],
  ['P', 'Real person'],
  ['G', 'Safety filter'],
  ['N', 'Next partner'],
  ['Esc', 'End call'],
  ['1–3', 'Language'],
]

export function Demo() {
  return (
    <Field>
      <Head kicker="Demo" color="cardinal" title="Let’s make a call" width={700}>
        <p>Click the phone to drive it. Arrow keys still move the deck.</p>
      </Head>
      <ul className="demo-keys">
        {KEYS.map(([key, what]) => (
          <li key={key}>
            <kbd>{key}</kbd>
            {what}
          </li>
        ))}
      </ul>
      <LiveConnect height={960} className="demo-phone" />
    </Field>
  )
}

// ---------------------------------------------------------------- Growth

/**
 * Who Duos is for, as two statements (the story deck's Fear slide): the words
 * you already have, then the push to use them. The GTM doc's three messaging
 * pillars arrive with the second line.
 */
const PILLARS: { title: string; glyph: GlyphName }[] = [
  { title: 'Speak your streak', glyph: 'flame' },
  { title: 'Safety first', glyph: 'shield' },
  { title: 'From the app to the airport', glyph: 'plane' },
]

export function Position() {
  const step = useSteps('position', 2)
  return (
    <Field className="position">
      <p className="t-kicker say-kicker" style={hue('fox')}>
        Growth · Who it’s for
      </p>
      <p className={cx('say-line position-first', step > 0 && 'is-past')}>You learned the words.</p>
      <Appear on={step > 0} as="p" className="say-line position-second" style={hue('fox')}>
        Now <em>use</em> them.
      </Appear>
      <Marks items={PILLARS} on={step > 0} className="position-pillars" />
      {/* Duolingo's own art: Duo, packed and reading the map. */}
      <Appear on={step > 0} delay={120} className="art position-art">
        <img src="/assets/art/duo-traveller.png" alt="" />
      </Appear>
    </Field>
  )
}

/**
 * The launch: green call booths in international airports, each linked to the
 * others, so whoever steps in is matched with a traveller somewhere else. The
 * team's mockup carries the steps on its own sign, so the slide doesn't repeat them.
 */
export function Booths() {
  return (
    <Field>
      <Head kicker="Step 2 · At the airport" color="fox" title={<>Duos booths at the <em>airport</em></>} width={800}>
        <p>Pick up the phone, talk to a learner at another airport.</p>
      </Head>
      <Appear delay={120} as="p" className="booth-fact" style={hue('fox')}>
        <span>~20</span>
        booths, all linked
      </Appear>
      {/* The team's mockup (AI-generated): the booth, and the sign beside it. */}
      <img className="booth-photo" src="/assets/growth/booth.jpg" alt="A green Duolingo call booth in an airport, with a sign explaining the four steps" />
    </Field>
  )
}

/** After the airports: the app itself, then the other places travellers already are (GTM doc). */
const CHANNELS: { title: string; body: string; glyph: GlyphName }[] = [
  { title: 'Inside the app', body: 'Right after a lesson', glyph: 'chat' },
  { title: 'Creators', body: '#SpeakYourStreak', glyph: 'heart' },
  { title: 'Airlines', body: 'Before you fly', glyph: 'plane' },
  { title: 'Campus & culture', body: 'Study abroad, festivals', glyph: 'flag' },
]

export function Channels() {
  return (
    <Field>
      <Head kicker="Growth · Channels" color="fox" title={<>Then, wherever <em>travellers</em> are</>} width={1200} />
      <Marks items={CHANNELS} className="channel-marks" />
    </Field>
  )
}

/**
 * The rollout as Duo's progress bar: three stops, and the bar fills to the
 * next one on each click, all the way on the last. Each stop is named for
 * where it meets you; the slides after it carry the same "Step N" kicker.
 */
const PHASES: { title: string; body: string }[] = [
  { title: 'In the app', body: 'Duo invites you after a lesson' },
  { title: 'At the airport', body: 'Call booths, filmed and shared' },
  { title: 'Through partners', body: 'Schools, airlines, cities' },
]

export function Launch() {
  const step = useSteps('launch', PHASES.length)
  return (
    <Field>
      <Head kicker="Growth · The plan" color="fox" title={<>Launch in three <em>steps</em></>} width={1200}>
        <p>Meet learners right before they need to speak.</p>
      </Head>
      <div className="phases" style={hue('fox')}>
        <div className="phase-bar">
          <span style={{ scale: `${step >= PHASES.length - 1 ? 1 : (2 * step + 1) / (2 * PHASES.length)} 1` }} />
        </div>
        {PHASES.map((item, i) => (
          <div key={item.title} className={cx('phase', step >= i && 'is-reached')}>
            <span className="lesson-node">{i + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </Field>
  )
}

/** One headline target per stage, a click each; the rest of the doc's KPIs are spoken. Learn is ours: fewer hints means more speaking on your own. */
const TARGETS: { stage: string; target: string; body: string }[] = [
  { stage: 'They try it', target: '7 days', body: 'from sign-up to a first call' },
  { stage: 'They come back', target: '3+', body: 'calls in the first month' },
  { stage: 'They improve', target: '50%', body: 'fewer hints by the fifth call' },
  { stage: 'It’s safe', target: '<1%', body: 'of calls reported' },
]

export function Measure() {
  const step = useSteps('measure', TARGETS.length)
  return (
    <Field>
      <Head kicker="Growth · Success" color="fox" title={<>How we’d know it <em>works</em></>} width={1200} />
      <div className="targets" style={{ gridTemplateColumns: `repeat(${TARGETS.length}, 1fr)` }}>
        {TARGETS.map((item, i) => (
          <Appear key={item.stage} on={step >= i} className="target" style={hue('fox')}>
            <Chip color="fox" outline>
              {item.stage}
            </Chip>
            <span className="target-n">{item.target}</span>
            <p>{item.body}</p>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

/**
 * Where Duos goes after launch, as a Duo path. Group rooms wait behind a lock:
 * a crowd is intimidating on day one, so one-on-one calls earn your way in.
 */
const NEXT: { title: string; body: string; locked?: boolean }[] = [
  { title: 'Duos', body: 'One-on-one calls, at launch.' },
  { title: 'Dynamic duo', body: 'Challenge a friend to a call, in their age pool.' },
  { title: 'Group rooms', body: 'Unlocked after 5 duos.', locked: true },
]

export function Next() {
  return (
    <Field>
      <Head kicker="Growth · Next" color="fox" title={<>One on one first, then <em>groups</em></>} width={1200}>
        <p>You earn your way into a room full of strangers.</p>
      </Head>
      <div className="lesson next-path">
        {NEXT.map((item, i) => (
          <Appear key={item.title} delay={90 * i} className="lesson-stop" style={{ ...hue('fox'), top: i % 2 ? 90 : 0 }}>
            <span className={cx('lesson-node', item.locked && 'is-locked')}>
              {item.locked ? <Glyph name="lock" size={72} /> : i + 1}
            </span>
            <span className="lesson-label">{item.title}</span>
            <p className="next-body">{item.body}</p>
          </Appear>
        ))}
      </div>
      <Owl className="next-owl" size={260} look="left" />
    </Field>
  )
}

// ---------------------------------------------------------------- Stubs

/**
 * A slide still to be designed: its title, the ideas already on the table,
 * and a sticker that says so.
 */
function stub(kicker: string, color: Hue, title: string, seeds: string[]) {
  return function Stub() {
    return (
      <Field className="stub">
        <Head kicker={kicker} color={color} title={title} />
        <ul className="stub-seeds">
          {seeds.map((seed) => (
            <li key={seed}>{seed}</li>
          ))}
        </ul>
        <Appear draw className="stub-sticker">
          <Chip color="bee">To build</Chip>
        </Appear>
      </Field>
    )
  }
}

export const stubs = {
  Unolingo: stub('Problem', 'beetle', '(Uno)lingo', [
    'Duolingo cut its branching paths for one linear path',
    'Example of the game winning over the learning',
    '“Pretty-looking trash”: the costume comes off on the next slide',
  ]),
}

// ---------------------------------------------------------------- Close

export function Ending() {
  return (
    <Field className="ending">
      <Owl className="ending-owl" size={420} look="up" />
      <Appear draw className="ending-bubble" delay={150}>
        <Bubble toward="down">¡Gracias!</Bubble>
      </Appear>
      <Head title="Thank you!" y={720} x={0} width={1920} size="large">
        {/* The talk hands over to the live demo. */}
        <p>Now see our live demo!</p>
      </Head>
    </Field>
  )
}
