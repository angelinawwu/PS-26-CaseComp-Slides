import { PeerAvatar } from './avatars'
import { Appear, Bubble, Chip, cx, Field, Glyph, Head, hue, Owl } from './primitives'
import { Marks } from './slides'
import { useSteps } from './useSteps'
import './growth.css'

/*
 * The story deck's channel slides (GTM doc, `Duolingo Product Marketing
 * Overview.pdf`): where Duos meets people, each at the moment right before
 * they'd need to speak. The slides carry a picture and a word or two; the
 * reasons are in SCRIPT.md.
 */

type GlyphName = Parameters<typeof Glyph>[0]['name']

// ---------------------------------------------------------------- In the app

/** What the invite comes with: a reason to say yes to a first call. */
const PERKS: { title: string; body: string; glyph: GlyphName }[] = [
  { title: 'A badge', body: 'For your first call', glyph: 'gem' },
  { title: 'Double XP', body: 'On your first three calls', glyph: 'bolt' },
]

export function InApp() {
  return (
    <Field>
      <Head kicker="Step 1 · In the app" color="fox" title={<>Duo invites you after a <em>lesson</em></>} width={900}>
        <p>To a real call, while the words are fresh.</p>
      </Head>
      <Marks items={PERKS} className="inapp-perks" />
      <Owl className="inapp-owl" size={420} look="left" />
      <Appear draw className="inapp-bubble" delay={150}>
        <Bubble toward="down">Now say it out loud!</Bubble>
      </Appear>
    </Field>
  )
}

// ---------------------------------------------------------------- Social

const TAGS = ['#SpeakYourStreak']

/**
 * A creator's split screen (two learners, live), then the hashtags people
 * post their own clips under, on the click.
 */
export function Social() {
  const step = useSteps('social', 2)
  return (
    <Field>
      <Head kicker="Step 2 · Online" color="fox" title={<>Creators film their <em>first call</em></>} width={800}>
        <p>Then everyone posts their own.</p>
      </Head>
      <div className="split" style={hue('fox')}>
        <div className="split-tile split-a">
          <PeerAvatar preset={0} isSpeaking />
        </div>
        <div className="split-tile split-b">
          <PeerAvatar preset={2} />
        </div>
        <span className="split-live">
          <Chip color="fox">Live</Chip>
        </span>
      </div>
      <div className="tags">
        {TAGS.map((tag, i) => (
          <Appear key={tag} on={step > 0} delay={90 * i}>
            <Chip color="fox" outline>
              {tag}
            </Chip>
          </Appear>
        ))}
      </div>
    </Field>
  )
}

// ---------------------------------------------------------------- Partners

/** Partners in the order a trip meets them, one per click, on Duo's progress bar. */
const TRIP: { title: string; when: string; glyph: GlyphName }[] = [
  { title: 'Study abroad', when: 'Before you go', glyph: 'people' },
  { title: 'Airlines', when: 'On the way', glyph: 'plane' },
  { title: 'Tourism boards', when: 'When you land', glyph: 'flag' },
  { title: 'Festivals', when: 'While you’re there', glyph: 'heart' },
]

export function Partners() {
  const step = useSteps('partners', TRIP.length)
  return (
    <Field>
      <Head kicker="Step 3 · Through partners" color="fox" title={<>Partners who reach <em>travelers</em></>} width={1200}>
        <p>Each one reaches people right before they need to speak.</p>
      </Head>
      <div className="trip" style={{ ...hue('fox'), gridTemplateColumns: `repeat(${TRIP.length}, 1fr)` }}>
        <div className="phase-bar">
          <span style={{ scale: `${step >= TRIP.length - 1 ? 1 : (2 * step + 1) / (2 * TRIP.length)} 1` }} />
        </div>
        {TRIP.map((item, i) => (
          <div key={item.title} className={cx('trip-stop', step >= i && 'is-reached')}>
            <span className="trip-node">
              <Glyph name={item.glyph} size={84} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.when}</p>
          </div>
        ))}
      </div>
    </Field>
  )
}
