import { LilyAvatar, PeerAvatar, TeamAvatar, type TeamMember } from './avatars'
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

/** Edit to the real team. Colours run in Duo's order, one per person. */
const TEAM: { name: string; role: string; color: Hue; avatar: TeamMember }[] = [
  { name: 'Angelina', role: 'Product design', color: 'feather', avatar: 'angelina' },
  { name: 'Annabella', role: 'Product growth', color: 'macaw', avatar: 'annabella' },
  { name: 'Elisa', role: 'Product management', color: 'fox', avatar: 'elisa' },
  { name: 'Ansu', role: 'Product management', color: 'beetle', avatar: 'ansu' },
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
        <LilyAvatar isCardIcon />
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
              <span className="team-avatar" style={hue(person.color)}>
                <TeamAvatar who={person.avatar} />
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

const KEEP: { title: string; body: string; glyph: Parameters<typeof Glyph>[0]['name'] }[] = [
  { title: 'Instant rewards', body: 'XP the moment a lesson ends.', glyph: 'bolt' },
  { title: 'A clear reason to come back', body: 'Streaks, leagues, gems.', glyph: 'flame' },
  { title: 'The owl', body: 'A mascot people actually like.', glyph: 'heart' },
]

export function Keep() {
  return (
    <Field>
      <Head kicker="Problem" color="beetle" title="What Duolingo gets right">
        <p>Whatever we add has to keep all three.</p>
      </Head>
      <div className="strengths">
        {KEEP.map((item, i) => (
          <Appear key={item.title} delay={80 * i}>
            <Card className="strength-card">
              <Glyph name={item.glyph} size={96} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Card>
          </Appear>
        ))}
      </div>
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

const HOW: { title: string; body: string }[] = [
  { title: 'Open Duos', body: 'Pick Lily (AI) or a real learner.' },
  { title: 'Your avatar speaks for you', body: 'Face hidden by default.' },
  { title: 'Your voice, your call', body: 'Real or synthetic, switch anytime.' },
]

export function Solution() {
  return (
    <Field>
      <Head kicker="Solution" color="macaw" title={<>Talk with Lily or a <em>real learner</em></>} width={860}>
        <p>Your avatar does the talking.</p>
      </Head>
      <ol className="how-list">
        {HOW.map((item, i) => (
          <Appear as="li" key={item.title} delay={80 * i} style={hue('macaw')}>
            <span className="how-n">{i + 1}</span>
            <span>
              <b>{item.title}</b>
              {item.body}
            </span>
          </Appear>
        ))}
      </ol>
      <Phone screen="lily" width={330} className="solution-back" />
      <Phone screen="home" width={390} className="solution-front" />
    </Field>
  )
}

/**
 * The judges asked why a person beats the AI. Side by side: Lily first, then
 * the real learner on a click. Lily stays in the product as the warm-up.
 */
const VERSUS: { who: string; tag: string; color?: Hue; points: string[] }[] = [
  {
    who: 'Lily (AI)',
    tag: 'The warm-up',
    points: [
      'Always there, no pressure',
      'The same style, every call',
      'Too agreeable to challenge you',
      'Easy to coast through',
    ],
  },
  {
    who: 'A real learner',
    tag: 'The point',
    color: 'macaw',
    points: [
      'Slang, humour and the culture behind them',
      'A new voice and new habits every call',
      'Someone counting on you to show up',
      'A real human connection',
    ],
  },
]

export function Why() {
  const step = useSteps('why', VERSUS.length)
  return (
    <Field>
      <Head kicker="Solution" color="macaw" title={<>Why a <em>real person</em>?</>} width={1200}>
        <p>Lily gets you talking. People get you fluent.</p>
      </Head>
      <div className="versus">
        {VERSUS.map((side, i) => (
          <Appear key={side.who} on={step >= i}>
            <Card color={side.color} className="versus-card">
              <div className="versus-who">
                <span className="versus-avatar">{i === 0 ? <LilyAvatar isCardIcon /> : <PeerAvatar preset={1} />}</span>
                <span>
                  <h3>{side.who}</h3>
                  <Chip color="macaw" outline={!side.color}>
                    {side.tag}
                  </Chip>
                </span>
              </div>
              <ul>
                {side.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Card>
          </Appear>
        ))}
      </div>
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

const GUARDIAN: { title: string; body: string; glyph: Parameters<typeof Glyph>[0]['name'] }[] = [
  { title: 'Age-verified matching', body: 'Adults, teens and kids in separate pools.', glyph: 'shield' },
  { title: 'Face hidden by default', body: 'Your Duolingo avatar talks for you.', glyph: 'mask' },
  { title: 'Your voice, your choice', body: 'Real or synthetic, even mid-call.', glyph: 'mic' },
  { title: 'Personal info filter', body: 'Numbers, addresses and handles muted live.', glyph: 'lock' },
  { title: 'One-tap report & block', body: 'Reviewed by the safety team.', glyph: 'flag' },
]

export function Safety() {
  return (
    <Field>
      <Head kicker="Solution · Duo Guardian" color="macaw" title="Safe by design" width={900}>
        <p>Safety comes first. Talking to strangers is the biggest barrier, so we remove it.</p>
      </Head>
      <ul className="guardian">
        {GUARDIAN.map((item, i) => (
          <Appear as="li" key={item.title} delay={60 * i}>
            <Glyph name={item.glyph} size={48} />
            <span>
              <b>{item.title}</b>
              {item.body}
            </span>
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

/** Who Duos is for, and the three things every message says (GTM doc's pillars). */
const PILLARS: { title: string; body: string; glyph: Parameters<typeof Glyph>[0]['name'] }[] = [
  { title: 'Speak your streak', body: 'Take what you learned in lessons, and use it with real people.', glyph: 'flame' },
  { title: 'Safety first', body: 'Verified accounts and age guardrails, on every call.', glyph: 'shield' },
  { title: 'From the app to the airport', body: 'Real practice for travel, study abroad and work.', glyph: 'plane' },
]

export function Position() {
  return (
    <Field>
      <Head kicker="Growth · Who it’s for" color="fox" title={<>Learners who know the words, but have never <em>used</em> them</>} width={1400}>
        <p>Our own active learners first. Then travellers, students going abroad and work trips.</p>
      </Head>
      <div className="strengths pillars">
        {PILLARS.map((item, i) => (
          <Appear key={item.title} delay={80 * i}>
            <Card className="strength-card">
              <Glyph name={item.glyph} size={96} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Card>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

/**
 * The launch: green call booths in international airports, each linked to the
 * others, so whoever steps in is matched with a traveller somewhere else.
 * The steps follow the sign in the team's mockup (GTM doc).
 */
const BOOTH: { title: string; body: string }[] = [
  { title: 'Scan', body: 'Log in with the QR code, or make an account.' },
  { title: 'Choose', body: 'The language you’re flying to.' },
  { title: 'Call', body: 'Pick up the phone: a traveller at another airport.' },
  { title: 'Practice', body: 'Both avatars on screen, and bonus XP after.' },
]

export function Booths() {
  return (
    <Field>
      <Head kicker="Growth · Airports" color="fox" title={<>Duos booths at the <em>airport</em></>} width={900}>
        <p>Turn your layover into a conversation.</p>
      </Head>
      <ol className="how-list booth-steps">
        {BOOTH.map((item, i) => (
          <Appear as="li" key={item.title} delay={80 * i} style={hue('fox')}>
            <span className="how-n">{i + 1}</span>
            <span>
              <b>{item.title}</b>
              {item.body}
            </span>
          </Appear>
        ))}
      </ol>
      {/* The team's mockup (AI-generated): the booth, and the sign beside it. */}
      <img className="booth-photo" src="/assets/growth/booth.jpg" alt="A green Duolingo call booth in an airport, with a sign explaining the four steps" />
    </Field>
  )
}

/** After the airports: the app itself, then the other places travellers already are (GTM doc). */
const CHANNELS: { title: string; body: string; glyph: Parameters<typeof Glyph>[0]['name'] }[] = [
  { title: 'Inside the app', body: 'A nudge after a lesson or a Lily chat. Double XP on your first three calls.', glyph: 'chat' },
  { title: 'Creators', body: 'Travel and language creators test their Duolingo live. #SpeakYourStreak', glyph: 'heart' },
  { title: 'Airlines', body: 'A pre-flight email, and Duos in the in-flight entertainment.', glyph: 'plane' },
  { title: 'Campus & culture', body: 'Study-abroad programs, language departments, tourism boards, festivals.', glyph: 'flag' },
]

export function Channels() {
  return (
    <Field>
      <Head kicker="Growth · Channels" color="fox" title={<>Then, wherever <em>travellers</em> are</>} width={1200}>
        <p>Families, business trips, study abroad: not just college students.</p>
      </Head>
      <div className="channels">
        {CHANNELS.map((item, i) => (
          <Appear key={item.title} delay={70 * i}>
            <Card className="channel-card">
              <Glyph name={item.glyph} size={64} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Card>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

/** The rollout in three phases, one per click. Launch week is the picked-out card. */
const PHASES: { phase: string; title: string; color?: Hue; points: string[] }[] = [
  {
    phase: 'Phase 1',
    title: 'Pre-launch',
    points: [
      '“Learn better in Duos” teasers on TikTok, Instagram and X',
      'A beta for 30+ day streaks, who invite friends',
      'Tune matching and call quality on their feedback',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Launch week',
    color: 'fox',
    points: [
      'An in-app countdown',
      'The airport booths open, livestreamed by creators',
      'A push: “You know 1,200 words. Now use them.”',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'After launch',
    points: [
      'Conversation streaks, on top of the daily one',
      'Weekly speaking quests and friend challenges',
      'More airlines, and more tuning',
    ],
  },
]

export function Launch() {
  const step = useSteps('launch', PHASES.length)
  return (
    <Field>
      <Head kicker="Growth · Launch" color="fox" title={<>Launch in three <em>phases</em></>} width={1200} />
      <div className="phases">
        {PHASES.map((item, i) => (
          <Appear key={item.phase} on={step >= i}>
            <Card color={item.color} className="phase-card">
              <Chip color="fox">{item.phase}</Chip>
              <h3>{item.title}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Card>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

/** The funnel we'd watch, each stage as a question, with the doc's targets. */
const FUNNEL: { stage: string; question: string; metrics: { target: string; body: string }[] }[] = [
  {
    stage: 'Acquire',
    question: 'Do they try it?',
    metrics: [
      { target: 'Opt-in', body: 'daily learners who set up Duos in launch month' },
      { target: 'Invites', body: 'new and returning learners from beta codes and booth QR scans' },
      { target: 'Reach', body: 'views on #SpeakYourStreak and the booth content' },
    ],
  },
  {
    stage: 'Activate',
    question: 'Does the first call land?',
    metrics: [
      { target: '7 days', body: 'to a first call, after setup' },
      { target: '< 30 s', body: 'to match with a partner at your level' },
      { target: '3–5 min', body: 'per call, rated 4+ stars by both people' },
    ],
  },
  {
    stage: 'Retain',
    question: 'Do they come back?',
    metrics: [
      { target: '3+', body: 'calls in the first 30 days' },
      { target: 'Lift', body: 'in 30-day retention, Duos learners vs. the rest' },
      { target: '< 1%', body: 'of calls reported or blocked' },
    ],
  },
]

export function Measure() {
  return (
    <Field>
      <Head kicker="Growth · Success" color="fox" title={<>How we’d know it <em>works</em></>} width={1200} />
      <div className="funnel">
        {FUNNEL.map((item, i) => (
          <Appear key={item.stage} delay={80 * i}>
            <Card className="funnel-card">
              <Chip color="fox">{`${i + 1} · ${item.stage}`}</Chip>
              <h3>{item.question}</h3>
              <ul>
                {item.metrics.map((metric) => (
                  <li key={metric.body}>
                    <b>{metric.target}</b>
                    {metric.body}
                  </li>
                ))}
              </ul>
            </Card>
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
        <p>A room full of strangers is a lot on day one, so you earn your way in.</p>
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
        <p>Questions?</p>
      </Head>
    </Field>
  )
}
